import { createSupabaseServerClient } from "../../../lib/supabase/server";
import {AreaTools} from "../_components/AreaTools";
import {Disclosure} from "../_components/Disclosure";
import { CommandCenterShell, normalizeContext } from "../_components/CommandCenterShell";
import { accessMessage, getCommandAccess } from "../_lib/access";
import styles from "../command-center.module.css";

type Task={id:string;title:string;description:string|null;status:string;priority:string|null;due_at:string|null};
type Need={id:string;title:string;category:string;status:string;priority:string|null;needed_by:string|null};

function bucket(title:string){
 const v=title.toLowerCase();
 if(/rent|housing|landlord|eviction|utility|electric/.test(v)) return "Housing & Stability";
 if(/bus|ride|transport|work|job|shift/.test(v)) return "Transportation & Work";
 if(/family promise|cis|communities in schools|mch|salvation|assistance|agency|follow up|callback|resource/.test(v)) return "Assistance / Case Management";
 if(/laundry|clothes|clothing|food|grocery|household/.test(v)) return "Household Continuity";
 return "Other";
}

export default async function FamilyStabilityPage({searchParams}:{searchParams:Promise<{context?:string}>}){
 const context=normalizeContext((await searchParams).context);
 const access=await getCommandAccess();
 if(access.state!=="ready"){const m=accessMessage(access.state);return <CommandCenterShell active="family-stability" context={context}><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p></section></CommandCenterShell>}
 const supabase=await createSupabaseServerClient();
 const [taskRes,needRes]=await Promise.all([
   supabase.from("tasks").select("id,title,description,status,priority,due_at").eq("organization_id",access.organizationId).not("status","in",'("completed","complete","archived","cancelled")').order("updated_at",{ascending:false}).limit(100),
   supabase.from("household_needs").select("id,title,category,status,priority,needed_by").eq("organization_id",access.organizationId).not("title","ilike","[Historical — not a current bill]%").not("status","in",'("completed","declined","resolved")').order("updated_at",{ascending:false}).limit(50)
 ]);
 const allTasks=(taskRes.data??[]) as Task[];
 const tasks=allTasks.filter(t=>bucket(t.title)!=="Other"&&!["archived","cancelled","completed","complete"].includes(t.status));
 const needs=((needRes.data??[]) as Need[]).filter(n=>!n.title.startsWith("[Historical — not a current bill]")&&!["completed","declined","resolved"].includes(n.status));
 const groups=["Housing & Stability","Transportation & Work","Assistance / Case Management","Household Continuity"] as const;
 return <CommandCenterShell active="area" context={context}>
  <div className={styles.pageTitle}><div className={styles.eyebrow}>Family case-management layer</div><h1>Family Stability</h1><p>Current housing, transport, assistance and household needs.</p></div>
  <AreaTools links={[["Family calendar","/command-center/calendar?context=family"],["Follow-ups","/command-center/waiting"],["Historical records","/command-center/family-history"]]}/>
  {groups.map((g,index)=>{const items=tasks.filter(t=>bucket(t.title)===g);return <Disclosure key={g} title={g} icon="◆" meta={String(items.length)} name="stability-groups" open={index===0}>
  {items.length?items.map(t=><Disclosure key={t.id} title={t.title} meta={t.priority??"normal"} name={"stability-"+g}><p>{t.status.replaceAll("_"," ")} · {t.due_at?"Due "+new Date(t.due_at).toLocaleDateString():"No due date"}</p></Disclosure>):<p>No open cases in this category.</p>}
  </Disclosure>})}
  <Disclosure title="Household needs" icon="📦" meta={String(needs.length)} name="stability-groups">
  {needs.length?needs.map(n=><Disclosure key={n.id} title={n.title} meta={n.status} name="household-needs"><p>{n.category} · {n.priority??"normal"} priority · {n.needed_by?"Needed "+new Date(n.needed_by+"T12:00:00").toLocaleDateString():"No target date"}</p></Disclosure>):<p>No household needs recorded.</p>}
  </Disclosure>
 </CommandCenterShell>
}
