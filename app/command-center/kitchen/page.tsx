import type { Metadata } from "next";
import Link from "next/link";
import { createSupabaseServerClient } from "../../../lib/supabase/server";
import {Disclosure} from "../_components/Disclosure";
import { CommandCenterShell } from "../_components/CommandCenterShell";
import { accessMessage, getCommandAccess } from "../_lib/access";
import { saveInventory, saveMeal, toggleShoppingItem } from "./actions";
import { PrintButton } from "./PrintButton";
import styles from "../command-center.module.css";
import kitchen from "./kitchen.module.css";

export const metadata: Metadata = {title:"Food & Kitchen | Hands Gifted Command Center",robots:{index:false,follow:false}};
export const dynamic = "force-dynamic";
type Stock = {id:string;item_name:string;category:string|null;quantity:number|null;unit:string|null;status:string;storage_location:string|null;notes:string|null};
type Trip = {id:string;store:string;shopping_date:string;status:string;notes:string|null};
type ListItem = {id:string;trip_id:string;item_name:string;target_quantity:number|null;unit:string|null;status:string;notes:string|null};
type Routine = {id:string;title:string;steps:{step:string;instruction:string;assistant_tip?:string}[]};
type Meal = {id:string;meal_date:string;meal_type:string;notes:string|null};
const groups = ["refrigerator","freezer","pantry","counter","other"];
const labels:Record<string,string>={refrigerator:"Refrigerator",freezer:"Freezer",pantry:"Pantry",counter:"Counter",other:"Other"};
const notices:Record<string,string>={saved:"Saved to your family database.",denied:"Only authorized parents can change this area.",invalid:"Please check the values and try again.",duplicate:"An item with this name already exists. Edit it instead.",failed:"The database did not save this change. Please try again.",notfound:"That item was not found."};
function localDay(){return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}
function offset(date:string, days:number){const d=new Date(date+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
function group(row:Stock){const loc=(row.storage_location??"").toLowerCase();return loc==="fridge"?"refrigerator":groups.includes(loc)?loc:"other"}
function label(row:Stock){if(row.quantity===null&&row.status==="ok") return "Count needed";return row.status==="out"?"Out":row.status==="low"?"Low":row.status==="need"?"Check / replenish":row.status==="replace"?"Replace":row.status==="ok"?"On hand":row.status}
function current(row:Stock){return row.quantity===null?"Not counted":String(row.quantity)+(row.unit?" "+row.unit:"")}
function StockForm({item}:{item?:Stock}){
 return <form className={kitchen.form} action={saveInventory}>
 <input type="hidden" name="id" value={item?.id??""}/>
 <label>Item<input name="item_name" required maxLength={160} defaultValue={item?.item_name??""}/></label>
 <label>Remaining quantity<input name="quantity" type="number" min="0" max="1000000" step="any" defaultValue={item?.quantity??""} placeholder="Leave blank if unknown"/></label>
 <label>Unit<input name="unit" maxLength={40} defaultValue={item?.unit??""} placeholder="pack, lb, each"/></label>
 <label>Category<input name="category" maxLength={80} defaultValue={item?.category??"food"}/></label>
 <label>Storage<select name="storage_location" defaultValue={item?group(item):"pantry"}>{groups.map(g=><option key={g} value={g}>{labels[g]}</option>)}</select></label>
 <label>Status<select name="status" defaultValue={["ok","low","out","need","replace"].includes(item?.status??"")?item?.status:"ok"}><option value="ok">On hand / check quantity</option><option value="low">Low</option><option value="out">Out</option><option value="need">Check / replenish</option><option value="replace">Replace spoiled / unusable</option></select></label>
 <label>Package use-by (optional)<input name="expiry" type="date"/></label>
 <label className={kitchen.wide}>New note (optional)<textarea name="note" maxLength={1200} rows={2}/></label>
 <p className={kitchen.wide}>Purchase history and earlier notes remain saved. Leave quantity blank when it is not confirmed.</p>
 <button type="submit" className={styles.button}>{item?"Save count":"Add item"}</button>
 </form>
}
export default async function KitchenPage({searchParams}:{searchParams:Promise<{notice?:string;view?:string;day?:string;trip?:string;area?:string}>}){
 const params=await searchParams;
 const access=await getCommandAccess();
 if(access.state!=="ready"||!["owner","admin"].includes(access.role)){
  const message=access.state==="ready"?{title:"Parent access required",body:"Only authorized household administrators can view or change kitchen inventory."}:accessMessage(access.state);
  return <CommandCenterShell active="area" context="family"><section className={styles.access}><h1>{message.title}</h1><p>{message.body}</p><Link href="/family">Family sign in</Link></section></CommandCenterShell>
 }
 const supabase=await createSupabaseServerClient();
 const today=localDay();
 const day=params.day&&/^\d{4}-\d{2}-\d{2}$/.test(params.day)&&!Number.isNaN(Date.parse(params.day))?params.day:today;
 const [stock, meal, tripResult, routineResult]=await Promise.all([
  supabase.from("household_inventory").select("id,item_name,category,quantity,unit,status,storage_location,notes").eq("organization_id",access.organizationId).order("item_name").limit(1000),
  supabase.from("kitchen_meal_plans").select("id,meal_date,meal_type,notes").eq("organization_id",access.organizationId).gte("meal_date",day).lte("meal_date",offset(day,6)).order("meal_date").order("meal_type"),
  supabase.from("kitchen_shopping_trips").select("id,store,shopping_date,status,notes").eq("organization_id",access.organizationId).in("status",["planned","shopping","completed"]).order("shopping_date",{ascending:false}).limit(20),
  supabase.from("household_sops").select("id,title,steps").eq("organization_id",access.organizationId).eq("active",true).ilike("title","Monday childcare and meal routine%").order("updated_at",{ascending:false}).limit(3)
 ]);
 const rows=(stock.data??[]) as Stock[];
 const meals=(meal.data??[]) as Meal[];
 const shopping=rows.filter(r=>["out","low","need","replace"].includes(r.status));
 const trips=(tripResult.data??[]) as Trip[];
 const selectedTrip=trips.find(t=>t.id===params.trip)??trips.find(t=>["planned","shopping"].includes(t.status))??trips[0];
 const tripItems=selectedTrip?await supabase.from("kitchen_shopping_items").select("id,trip_id,item_name,target_quantity,unit,status,notes").eq("trip_id",selectedTrip.id).order("item_name").limit(250):null;
 const list=(tripItems?.data??[]) as ListItem[];
 const inCart=list.filter(i=>i.status==="in_cart"||i.status==="purchased").length;
 const routines=(routineResult.data??[]) as Routine[];
 const unknown=rows.filter(r=>r.quantity===null);
 const view=params.view==="shopping"?"shopping":params.view==="meals"?"meals":params.view==="check"?"check":params.view==="routine"?"routine":"stock";
 const shown=view==="check"?unknown:rows;
 return <CommandCenterShell active="area" context="family">
 <div className={styles.pageTitle}><div className={styles.eyebrow}>Private family operations</div><h1>{params.area==="inventory"?"Inventory Center":"Food & Kitchen"}</h1><p>Your inventory, shopping, meals and preparation schedule, in one place.</p></div>
 <div className={kitchen.goldBand}><strong>{rows.length} inventory items</strong><span>{unknown.length} need a count</span><span>{shopping.length} low / out / replace</span>{selectedTrip?<span>{inCart} / {list.length} shopping items checked</span>:null}</div>
 {params.notice&&notices[params.notice]?<div role="status" className={styles.notice}>{notices[params.notice]}</div>:null}
 {stock.error||meal.error||tripResult.error||tripItems?.error||routineResult.error?<div role="alert" className={styles.notice}>Some private data could not be loaded. Missing records are not zero stock. Please refresh or contact your administrator.</div>:null}
 <nav className={kitchen.tabs} aria-label="Kitchen views">{[["stock","Inventory"],["shopping","Shopping list"],["meals","Meal planner"],["routine","Prep & care"],["check","Count needed"]].map(([key,name])=><Link key={key} className={view===key?kitchen.selected:""} href={"/command-center/kitchen?view="+key+(params.area==="inventory"?"&area=inventory":"")}>{name}</Link>)}</nav>
 {view==="shopping"?<section className={styles.section}>
 <div className={styles.sectionHeader}><h2>Shopping list</h2><PrintButton label="Print shopping list"/></div>
 {trips.length?<div className={kitchen.tools}>{trips.map(t=><Link key={t.id} className={selectedTrip?.id===t.id?kitchen.selected:""} href={"/command-center/kitchen?view=shopping&trip="+t.id}>{t.store} · {t.shopping_date}</Link>)}</div>:null}
 {selectedTrip?<Disclosure title={selectedTrip.store+" · "+selectedTrip.shopping_date} meta={inCart+" / "+list.length+" checked"} name="shopping-groups" open={Boolean(params.notice)} id="shopping-trip"><p>{inCart} of {list.length} items checked. Check an item when it goes in the cart; inventory is not changed until you reconcile the actual receipt.</p>
 {list.map(i=><div key={i.id} className={kitchen.shopRow}><form action={toggleShoppingItem}><input type="hidden" name="trip_id" value={selectedTrip.id}/><input type="hidden" name="item_id" value={i.id}/><input type="hidden" name="status" value={i.status==="in_cart"?"planned":"in_cart"}/><button className={kitchen.checkButton} type="submit" disabled={!["planned","shopping"].includes(selectedTrip.status)||!["planned","in_cart"].includes(i.status)} aria-label={(i.status==="in_cart"?"Uncheck ":"Check ")+i.item_name} aria-pressed={i.status==="in_cart"||i.status==="purchased"}>{i.status==="in_cart"||i.status==="purchased"?"✓":"□"}</button></form><div><strong>{i.item_name}</strong><p>{i.target_quantity===null?"Quantity to decide":i.target_quantity+" "+(i.unit??"")}{i.notes?" · "+i.notes:""}</p></div><span className={kitchen.status}>{i.status.replaceAll("_"," ")}</span></div>)}
 {!list.length&&!tripItems?.error?<p className={styles.empty}>No planned items on this trip.</p>:null}
 </Disclosure>:!tripResult.error?<p className={styles.empty}>No saved shopping trip yet.</p>:null}
 <Disclosure title="Inventory items to check or replenish" meta={String(shopping.length)} name="shopping-groups">{shopping.map(r=><details className={kitchen.item} key={r.id} id={r.id}><summary><span><strong>{r.item_name}</strong><small>{current(r)}</small></span><span className={kitchen.status}>{label(r)}</span></summary><StockForm item={r}/></details>)}</Disclosure>
 </section>:view==="routine"?<section className={styles.section}><div className={styles.sectionHeader}><h2>Preparation & caregiver schedule</h2><PrintButton label="Print care plan"/></div>
 {routines.map(r=><Disclosure key={r.id} title={r.title} name="care-plans">{Array.isArray(r.steps)?r.steps.map((s,i)=><div className={kitchen.scheduleRow} key={i}><strong>{s.step}</strong><p>{s.instruction}</p>{s.assistant_tip?<small>{s.assistant_tip}</small>:null}</div>):null}</Disclosure>)}
 {!routines.length&&!routineResult.error?<p className={styles.empty}>No dated caregiver schedule saved.</p>:null}<Link href="/command-center/checklists#sabbath-prep">Sabbath preparation checklist →</Link>
 </section>:view==="meals"?<section className={styles.section}>
 <div className={styles.sectionHeader}><h2>Meal planner · {day} through {offset(day,6)}</h2></div>
 <div className={kitchen.tools}><Link href={"/command-center/kitchen?view=meals&day="+offset(day,-7)}>Previous week</Link><Link href={"/command-center/kitchen?view=meals&day="+today}>This week</Link><Link href={"/command-center/kitchen?view=meals&day="+offset(day,7)}>Next week</Link></div>
 {meals.map(m=><details className={kitchen.item} key={m.id} name="meal-details"><summary><span><strong>{m.meal_date} · {m.meal_type}</strong><small className={kitchen.mealSummary}>{(m.notes??"").split(/\nPrevious plan:| \| Previous plan:/)[0]}</small></span></summary><p>{m.notes}</p><form className={kitchen.form} action={saveMeal}><input type="hidden" name="meal_date" value={m.meal_date}/><input type="hidden" name="meal_type" value={m.meal_type}/><label className={kitchen.wide}>New plan<textarea name="notes" maxLength={1200} required rows={3}/></label><button className={styles.button}>Save meal</button></form></details>)}
 {!meal.error&&!meals.length?<p className={styles.empty}>No meals planned for this week.</p>:null}
 <details className={kitchen.item}><summary><strong>Add a meal plan</strong></summary><form className={kitchen.form} action={saveMeal}><label>Date<input type="date" name="meal_date" required defaultValue={day}/></label><label>Meal<select name="meal_type">{["breakfast","lunch","dinner","snack"].map(t=><option key={t}>{t}</option>)}</select></label><label className={kitchen.wide}>Plan<textarea name="notes" required maxLength={1200}/></label><button className={styles.button}>Save meal</button></form></details>
 </section>:<>
 <div className={kitchen.tools}><PrintButton/><details className={kitchen.add}><summary>Add food / shopping need</summary><StockForm/></details></div>
 {groups.map(g=>{const matches=shown.filter(r=>group(r)===g);return <Disclosure key={g} title={labels[g]} icon="📦" name="inventory-storage" meta={String(matches.length)}>{matches.map(r=><details className={kitchen.item} key={r.id} id={r.id} name={"inventory-items-"+g}><summary><span><strong>{r.item_name}</strong><small>{current(r)}</small></span><span className={kitchen.status}>{label(r)}</span></summary>{r.notes?<p className={kitchen.notes}>{r.notes}</p>:null}<StockForm item={r}/></details>)}{!matches.length&&!stock.error?<p className={styles.empty}>No matching items.</p>:null}</Disclosure>})}
 </>}
 </CommandCenterShell>
}
