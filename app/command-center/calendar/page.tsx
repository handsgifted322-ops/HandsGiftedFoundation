import {Disclosure} from "../_components/Disclosure";
import { createSupabaseServerClient } from "../../../lib/supabase/server";
import {AreaTools} from "../_components/AreaTools";
import { CommandCenterShell, normalizeContext } from "../_components/CommandCenterShell";
import { accessMessage, getCommandAccess } from "../_lib/access";
import styles from "../command-center.module.css";

type EventRow={id:string;title:string;when:string;kind:string;href:string};
export default async function CalendarPage({searchParams}:{searchParams:Promise<{context?:string;focus?:string}>}){
 const params=await searchParams;const context=normalizeContext(params.context);const executive=params.focus==="executive"; const access=await getCommandAccess();
 if(access.state!=="ready"){const m=accessMessage(access.state);return <CommandCenterShell active="calendar" context={context}><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p></section></CommandCenterShell>}
 const supabase=await createSupabaseServerClient(); const org=access.organizationId;
 const [tasksRes,academyRes]=await Promise.all([
   supabase.from("tasks").select("id,title,due_at,status").eq("organization_id",org).not("due_at","is",null).not("status","in",'("complete","completed","archived","cancelled")').order("due_at",{ascending:true}).limit(30),
   supabase.from("academy_assignments").select("id,title,due_at,status").eq("organization_id",org).not("due_at","is",null).not("status","in",'("complete","completed","archived","cancelled")').order("due_at",{ascending:true}).limit(20),
 ]);
 const events:EventRow[]=[...(tasksRes.data??[]).filter(r=>!["archived","cancelled","completed","complete"].includes(r.status)&&r.due_at&&!Number.isNaN(Date.parse(r.due_at))).map((r:any)=>({id:`task-${r.id}`,title:r.title,when:r.due_at,kind:"Task",href:"/command-center/operations"})),...(academyRes.data??[]).filter(r=>r.due_at&&!Number.isNaN(Date.parse(r.due_at))).map((r:any)=>({id:`academy-${r.id}`,title:r.title,when:r.due_at,kind:"Academy",href:"/command-center/academy"}))].sort((a,b)=>new Date(a.when).getTime()-new Date(b.when).getTime());
 const master=executive&&access.role==="owner"?await supabase.from("project_context_entries").select("title,summary,metadata").eq("organization_id",org).eq("confidentiality","private").ilike("title","Master workstream register%").order("updated_at",{ascending:false}).limit(1):null;
 const registry=master?.data?.[0];
 const registryMeta=registry?.metadata as {counts?:Record<string,number>;workstreams?:{lane:string;status:string;next:string;canonical:string;overlaps?:string[]}[]}|undefined;
 const byKind=["Task","Academy"];
 return <CommandCenterShell active={executive?"area":"calendar"} context={context}><div className={styles.pageTitle}><h1>{executive?"Executive":"Calendar"}</h1><p>Choose a schedule or workstream.</p></div>
 {executive?<AreaTools links={[["New task","/command-center/inbox#capture"],["Waiting & follow-ups","/command-center/waiting"],["Weekly review","/command-center/review"]]}/>:null}
 {tasksRes.error||academyRes.error||master?.error?<p role="alert">Some scheduled records could not be loaded.</p>:null}
 {registry?<Disclosure title="Master workstream register" meta={registryMeta?.counts?.open!==undefined?registryMeta.counts.open+" not closed":"Saved"} name="executive-tools"><p>Initial reconciliation; verify status before closing records.</p>{registryMeta?.counts?<p>{registryMeta.counts.projects} projects · {registryMeta.counts.task_records} task records · {registryMeta.counts.completed} completed · {registryMeta.counts.archived} archived.</p>:null}{registryMeta?.workstreams?.map(w=><Disclosure key={w.lane} title={w.lane} meta={w.status} name="master-workstreams"><p><strong>Existing project:</strong> {w.canonical}</p><p>{w.next}</p><p>{w.overlaps?.join(" · ")}</p></Disclosure>)}</Disclosure>:null}
 {byKind.map(kind=>{const items=events.filter(e=>e.kind===kind);return <Disclosure key={kind} title={kind==="Task"?"Scheduled tasks & deadlines":"Academy deadlines"} meta={String(items.length)} name="executive-tools">{items.length?items.map(e=><Disclosure key={e.id} title={e.title} meta={new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(new Date(e.when))} name={"calendar-"+kind}><p>{new Intl.DateTimeFormat("en-US",{dateStyle:"full",timeStyle:"short"}).format(new Date(e.when))}</p><a href={e.href}>Open related work →</a></Disclosure>):<p>No dated records.</p>}</Disclosure>})}
 </CommandCenterShell>
}
