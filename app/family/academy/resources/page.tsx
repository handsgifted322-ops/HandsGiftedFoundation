import type { Metadata } from "next";
import {CommandCenterShell} from "../../../command-center/_components/CommandCenterShell";
import {Disclosure} from "../../../command-center/_components/Disclosure";
import {AreaTools} from "../../../command-center/_components/AreaTools";
import styles from "../../../command-center/command-center.module.css";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";

export const metadata: Metadata = {
  title: "Practical Life Resources | Hands Gifted Family Academy",
  robots: { index: false, follow: false },
};

type SopRow = {
  id: string;
  zone_id: string | null;
  title: string;
  steps: unknown;
  age_versions: unknown;
  safety_notes: string | null;
  scripture_reference: string | null;
};
type ZoneRow = { id: string; name: string };
type JsonMap = Record<string, unknown>;
type Step = { step?: number; instruction?: string; assistant_tip?: string };

function asMap(value: unknown): JsonMap {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonMap) : {};
}

function audienceKey(ageGroup: string) {
  const value = ageGroup.toLowerCase();
  if (value.includes("teen")) return "teen";
  if (value.includes("older") || value.includes("middle")) return "older_child";
  return "elementary";
}

export default async function AcademySopResourcesPage() {
  let state: "config" | "signed_out" | "unlinked" | "ready" = "signed_out";
  let learnerName = "Family Learner";
  let householdRole = "child";
  let ageGroup = "elementary";
  let sops: SopRow[] = [];
  let zones: ZoneRow[] = [];

  try {
    const supabase = await createSupabaseServerClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) state = "signed_out";
    else {
      const { data: member } = await supabase
        .from("household_members")
        .select("id,display_name,household_role,age_group,organization_id")
        .eq("user_id", auth.user.id)
        .eq("is_active", true)
        .maybeSingle();
      if (!member) state = "unlinked";
      else {
        state = "ready";
        learnerName = member.display_name;
        householdRole = String(member.household_role ?? "child");
        ageGroup = String(member.age_group ?? "elementary");
        const [sopResult, zoneResult] = await Promise.all([
          supabase
            .from("household_sops")
            .select("id,zone_id,title,steps,age_versions,safety_notes,scripture_reference")
            .eq("organization_id", member.organization_id)
            .eq("active", true)
            .order("title", { ascending: true }),
          supabase
            .from("household_zones")
            .select("id,name")
            .eq("organization_id", member.organization_id)
            .eq("active", true),
        ]);
        sops = (sopResult.data ?? []) as SopRow[];
        zones = (zoneResult.data ?? []) as ZoneRow[];
      }
    }
  } catch {
    state = "config";
  }

  const zoneById = new Map(zones.map((zone) => [zone.id, zone.name]));
  const isAdult = householdRole === "parent" || householdRole === "adult";
  const ageKey = audienceKey(ageGroup);

  return <CommandCenterShell active="area" context="family">
    <div className={styles.pageTitle}><h1>Practical Life Resource Library</h1><p>Choose a guide to read and practice.</p></div>
    <AreaTools links={[["Academy World","/family/academy/world"],["Family dashboard","/family/dashboard"]]}/>
    {state !== "ready" ? <section className={styles.access}><h1>{state === "signed_out" ? "Sign in required" : state === "unlinked" ? "Account not linked" : "Resources unavailable"}</h1><p>No private procedures are shown without a linked family account.</p></section> : <>
        <Disclosure title="How to use the library" meta={isAdult?"Parent":"Learner"} name="resource-groups"><p>Learn → practice → verify. Follow safety instructions and ask an adult for help. Completion and parent verification remain in the family dashboard.</p></Disclosure>
        <Disclosure title={learnerName+"'s practical-life guides"} meta={sops.length+" guides"} name="resource-groups">
{sops.map((sop)=>{
          const ages = asMap(sop.age_versions);
          const ageGuidance = isAdult ? null : ages[ageKey];
          const rules = Array.isArray(ages.rules) ? ages.rules.filter((item): item is string => typeof item === "string") : [];
          const steps = Array.isArray(sop.steps) ? (sop.steps as Step[]) : [];
          return <Disclosure key={sop.id} title={sop.title} meta={sop.zone_id ? zoneById.get(sop.zone_id) : undefined} name="resource-guides">
            {!isAdult && typeof ageGuidance === "string" ? <p><strong>Your level:</strong> {ageGuidance}</p> : null}
            {sop.safety_notes ? <p><strong>Safety:</strong> {sop.safety_notes}</p> : null}
            {sop.scripture_reference ? <p><strong>Scripture:</strong> {sop.scripture_reference}</p> : null}
            {rules.length ? <div><strong>Rules</strong><ul>{rules.map((rule)=><li key={rule}>{rule}</li>)}</ul></div> : null}
            <div><strong>Steps</strong><ol>{steps.map((step,index)=><li key={`${sop.id}-${step.step ?? index}`}>{step.instruction ?? `Step ${index + 1}`}</li>)}</ol></div>
          </Disclosure>;
        })}</Disclosure>
      </>}
    </CommandCenterShell>;
}
