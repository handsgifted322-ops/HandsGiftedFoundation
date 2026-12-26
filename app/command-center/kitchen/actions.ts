"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "../../../lib/supabase/server";
import { getCommandAccess } from "../_lib/access";

const route = "/command-center/kitchen";
const statuses = ["ok", "low", "out", "need", "replace"] as const;
const locations = ["refrigerator", "freezer", "pantry", "counter", "other"] as const;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notice = (kind: string) => redirect(route + "?notice=" + kind);
const value = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function saveInventory(form: FormData) {
  const access = await getCommandAccess();
  if (access.state !== "ready" || !["owner", "admin"].includes(access.role)) return notice("denied");
  const id = value(form, "id");
  const name = value(form, "item_name");
  const unit = value(form, "unit");
  const category = value(form, "category");
  const rawQty = value(form, "quantity");
  const status = value(form, "status");
  const location = value(form, "storage_location");
  const note = value(form, "note");
  const expiry = value(form, "expiry");
  const qty = rawQty === "" ? null : Number(rawQty);
  if (!name || name.length > 160 || unit.length > 40 || category.length > 80 || note.length > 1200 ||
      (id && !uuid.test(id)) || (qty !== null && (!Number.isFinite(qty) || qty < 0 || qty > 1000000)) ||
      !statuses.includes(status as typeof statuses[number]) ||
      !locations.includes(location as typeof locations[number]) ||
      (expiry && !/^\d{4}-\d{2}-\d{2}$/.test(expiry))) return notice("invalid");

  const supabase = await createSupabaseServerClient();
  const org = access.organizationId;
  const { data: zone } = await supabase.from("household_zones").select("id")
    .eq("organization_id", org).ilike("name", "Kitchen Reset").maybeSingle();
  let prior = "";
  if (id) {
    const { data, error } = await supabase.from("household_inventory").select("notes")
      .eq("organization_id", org).eq("id", id).maybeSingle();
    if (error || !data) return notice("notfound");
    prior = data.notes ?? "";
  } else {
    const { data, error } = await supabase.from("household_inventory").select("id")
      .eq("organization_id", org).ilike("item_name", name.replace(/[%_\\]/g, "\\$&")).limit(1);
    if (error) return notice("failed");
    if (data?.length) return notice("duplicate");
  }
  // Keep the purchased quantities and earlier reports in the original note.
  // The existing schema has no date column for expiration; save an explicit label in notes.
  const check = "Inventory check " + new Date().toISOString().slice(0,10) + ": "
    + (qty === null ? "remaining quantity not confirmed" : "remaining " + qty + " " + (unit || "units"))
    + (expiry ? "; package use-by " + expiry : "") + (note ? "; " + note : "") + ".";
  const patch = { item_name: name, unit: unit || null, category: category || "food",
    quantity: qty, status: qty === 0 && status !== "replace" ? "out" : status, storage_location: location,
    ...(zone?.id ? {zone_id: zone.id} : {}), notes: [check, prior].filter(Boolean).join(" | "),
    updated_at: new Date().toISOString() };
  const result = id
    ? await supabase.from("household_inventory").update(patch).eq("organization_id", org).eq("id", id).select("id").maybeSingle()
    : await supabase.from("household_inventory").insert({ ...patch, organization_id: org }).select("id").single();
  if (result.error || !result.data) return notice("failed");
  revalidatePath(route);
  return notice("saved");
}

export async function saveMeal(form: FormData) {
  const access = await getCommandAccess();
  if (access.state !== "ready" || !["owner", "admin"].includes(access.role)) return notice("denied");
  const mealDate = value(form, "meal_date");
  const type = value(form, "meal_type");
  const text = value(form, "notes");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(mealDate) ||
      !["breakfast","lunch","dinner","snack"].includes(type) || !text || text.length > 1200) return notice("invalid");
  const supabase = await createSupabaseServerClient();
  const org = access.organizationId;
  const { data: existing, error } = await supabase.from("kitchen_meal_plans")
    .select("id,notes").eq("organization_id",org).eq("meal_date",mealDate).eq("meal_type",type);
  if (error || (existing?.length ?? 0) > 1) return notice("failed");
  const notes = "Updated meal plan: " + text + (existing?.[0]?.notes ? " | Previous plan: " + existing[0].notes : "");
  const result = existing?.[0]
    ? await supabase.from("kitchen_meal_plans").update({notes,recipe_id:null}).eq("organization_id",org).eq("id",existing[0].id).select("id").maybeSingle()
    : await supabase.from("kitchen_meal_plans").insert({organization_id:org, meal_date:mealDate, meal_type:type, notes}).select("id").single();
  if (result.error || !result.data) return notice("failed");
  revalidatePath(route);
  return notice("saved");
}

// A check means the item is in the cart, not paid for and not received into inventory.
export async function toggleShoppingItem(form: FormData) {
  const access = await getCommandAccess();
  const tripId = value(form, "trip_id");
  const itemId = value(form, "item_id");
  const nextStatus = value(form, "status");
  const shoppingNotice = (kind: string) => redirect(route + "?view=shopping&notice=" + kind + (uuid.test(tripId) ? "&trip=" + tripId : ""));
  if (access.state !== "ready" || !["owner", "admin"].includes(access.role)) return shoppingNotice("denied");
  if (!uuid.test(tripId) || !uuid.test(itemId) || !["planned","in_cart"].includes(nextStatus)) return shoppingNotice("invalid");
  const db = await createSupabaseServerClient();
  // The trip must belong to this signed-in household; the submitted item must be part of that trip.
  const {data: trip,error: tripError} = await db.from("kitchen_shopping_trips").select("id,status").eq("organization_id",access.organizationId).eq("id",tripId).maybeSingle();
  if(tripError || !trip || !["planned","shopping"].includes(trip.status)) return shoppingNotice("notfound");
  const {data:item,error:itemError} = await db.from("kitchen_shopping_items").update({status:nextStatus})
    .eq("trip_id",trip.id).eq("id",itemId).in("status",["planned","in_cart"]).select("id").maybeSingle();
  if(itemError || !item) return shoppingNotice("failed");
  revalidatePath(route);
  return shoppingNotice("saved");
}
