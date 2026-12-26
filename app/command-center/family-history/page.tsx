import Link from "next/link";
import { CommandCenterShell } from "../_components/CommandCenterShell";
import { getCommandAccess,accessMessage } from "../_lib/access";
import { createSupabaseServerClient } from "../../../lib/supabase/server";
import { Disclosure } from "../_components/Disclosure";
import styles from "../command-center.module.css";
export const dynamic="force-dynamic";
export default async function FamilyHistory(){
 const access=await getCommandAccess();
 if(access.state!=="ready"||access.role!=="owner"){const m=access.state==="ready"?{title:"Owner access required",body:"Historical private household records require the owner account."}:accessMessage(access.state);return <CommandCenterShell active="area"><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p></section></CommandCenterShell>}
 const db=await createSupabaseServerClient();const org=access.organizationId;
 const [olderTasks,needs,context]=await Promise.all([
 db.from("tasks").select("id,title,description,status,due_at").eq("organization_id",org).in("status",["archived","completed","complete","cancelled"]).order("updated_at",{ascending:false}).limit(100),
 db.from("household_needs").select("id,title,category,description,status,needed_by").eq("organization_id",org).order("updated_at",{ascending:false}).limit(100),
 db.from("project_context_entries").select("id,title,summary,created_at").eq("organization_id",org).in("area",["housing_stability","transportation_work","assistance_case_management"]).order("created_at",{ascending:false}).limit(100)
 ]);
 const housing=(r:{title:string})=>/rent|housing|apartment|utility|electric|evict|shelter|family promise|assistance|transport/i.test(r.title);
 return <CommandCenterShell active="area"><div className={styles.pageTitle}><h1>Family history & references</h1><p>Previous housing and assistance records are retained for reference. A historical entry does not mean a current bill or proof of payment.</p></div><Link href="/command-center/family-stability">Current family stability →</Link>
 {olderTasks.error||needs.error||context.error?<p role="alert">Some history could not be loaded.</p>:null}
 {(olderTasks.data??[]).filter(housing).map(r=><Disclosure key={r.id} title={r.title} meta={r.status}><p>{r.description}</p><p>{r.due_at??"No historical due date recorded"}</p></Disclosure>)}
 {(needs.data??[]).filter(r=>r.title.startsWith("[Historical — not a current bill]")||(housing(r)&&["resolved","completed","declined","archived","cancelled","closed","historical"].includes(r.status))).map(r=><Disclosure key={r.id} title={r.title} meta={r.status}><p>{r.category} · {r.needed_by??"No date"}</p><p>{r.description}</p></Disclosure>)}
 {(context.data??[]).map(r=><Disclosure key={r.id} title={r.title} meta={r.created_at?.slice(0,10)}><p>{r.summary}</p></Disclosure>)}
 </CommandCenterShell>
}
