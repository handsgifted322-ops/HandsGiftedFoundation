import { createSupabaseServerClient } from "../../../lib/supabase/server";
import { Disclosure } from "../_components/Disclosure";
import { AreaTools } from "../_components/AreaTools";
import { CommandCenterShell, normalizeContext } from "../_components/CommandCenterShell";
import { accessMessage, getCommandAccess } from "../_lib/access";
import { isFaithRoutine } from "../_lib/work-areas";
import styles from "../command-center.module.css";

const days=["","Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const inspiration=/^Spiritual Scripture Study • Shots of Real-Life Inspiration\s+\d+\s+—\s+/;
export default async function RoutinesPage({searchParams}:{searchParams:Promise<{context?:string;focus?:string}>}){
 const params=await searchParams; const context=normalizeContext(params.context); const faith=params.focus==="faith"; const access=await getCommandAccess();
 if(access.state!=="ready"){const m=accessMessage(access.state);return <CommandCenterShell active="routines" context={context}><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p></section></CommandCenterShell>}
 const supabase=await createSupabaseServerClient();
 const [{data,error},faithSops]=await Promise.all([
 supabase.from("household_routines").select("id,routine_name,weekday,start_time,instruction,active").eq("organization_id",access.organizationId).eq("active",true).order("weekday",{ascending:true}).order("sort_order",{ascending:true}).limit(100),
 faith?supabase.from("household_sops").select("id,title,steps,scripture_reference").eq("organization_id",access.organizationId).eq("active",true).ilike("title","%sabbath%").order("updated_at",{ascending:false}).limit(20):Promise.resolve(null)
 ]);
 const rows=faith?(data??[]).filter(isFaithRoutine):data??[];
 const lessons=rows.filter(r=>inspiration.test(r.routine_name)).sort((a,b)=>a.routine_name.localeCompare(b.routine_name));
 const other=rows.filter(r=>!inspiration.test(r.routine_name));
 const sabbath=other.filter(r=>/sabbath/i.test(r.routine_name));
 const prayer=other.filter(r=>!/sabbath/i.test(r.routine_name));
 function routine(r:typeof rows[number],name:string){return <Disclosure title={r.routine_name.replace(inspiration,"")} key={r.id} meta={String(r.start_time??"").slice(0,5)||undefined} name={name}><p>{typeof r.weekday==="number"?days[r.weekday]??"Routine":""}{r.start_time?" · "+String(r.start_time).slice(0,5):""}</p><p>{r.instruction||"Repeatable household routine"}</p></Disclosure>}
 return <CommandCenterShell active={faith?"area":"routines"} context={context}>
 <div className={styles.pageTitle}><h1>{faith?"Spiritual Foundation":"Routines & Playbooks"}</h1><p>Choose what you want to work on.</p></div>
 {error||faithSops?.error?<p role="alert">Some saved routines could not be loaded.</p>:null}
 {faith?<div>
 <Disclosure title="Prayer & quiet time" icon="☀" meta={String(prayer.length)} name="faith-sections">{prayer.length?prayer.map(r=>routine(r,"prayer-routines")):<p>No matching routines saved.</p>}</Disclosure>
 <Disclosure title="Family scripture study" icon="📖" name="faith-sections">
 <Disclosure title="Learning from our mistakes" name="study-topics"><p>Read Exodus 20:8–11, Ephesians 4:29, Luke 16:10 and 1 John 1:9. Discuss preparation before Sabbath, speaking respectfully, keeping shared spaces tidy and choosing one practical improvement. Close with prayer; keep it compassionate and age-appropriate.</p></Disclosure>
 <Disclosure title="Keeping the Sabbath holy" name="study-topics"><p>Read Genesis 2:2–3, Exodus 16:22–30, Exodus 35:2–3, Nehemiah 13:15–22, Isaiah 58:13–14 and Ecclesiasticus 33:7–9. Discuss rest, preparation, ordinary work and commerce. Read Matthew 12:10–12 about mercy and necessary care.</p></Disclosure>
 <AreaTools links={[["Bible & Faith studies","/bible-faith"],["Practical-life resource library","/family/academy/resources"]]}/>
 </Disclosure>
 <Disclosure title="Shots of Real-Life Inspiration" icon="✦" meta={lessons.length+" studies"} name="faith-sections">{lessons.length?lessons.map((r,i)=><Disclosure title={(i+1)+". "+r.routine_name.replace(inspiration,"")} key={r.id} name="inspiration-lessons" meta="Study"><p>{r.instruction}</p></Disclosure>):<p>No inspiration studies saved yet.</p>}</Disclosure>
 <Disclosure title="Sabbath preparation & routines" icon="☷" name="faith-sections"><AreaTools links={[["Open Sabbath preparation checklist","/command-center/checklists#sabbath-prep"]]}/>{sabbath.map(r=>routine(r,"sabbath-routines"))}{(faithSops?.data??[]).map(s=><Disclosure key={s.id} title={s.title} meta={s.scripture_reference??undefined} name="faith-sops">{Array.isArray(s.steps)?s.steps.map((step,i)=><p key={i}>{typeof step==="string"?step:typeof step==="object"&&step!==null&&"instruction" in step?String(step.instruction):""}</p>):null}</Disclosure>)}</Disclosure>
 <AreaTools links={[["Private journal","/command-center/journal"],["Procedure library","/command-center/sops"]]}/>
 </div>:<><AreaTools links={[["Daily checklists","/command-center/checklists"],["Procedure library","/command-center/sops"]]}/><Disclosure title="Active household routines" meta={String(rows.length)}>{rows.length?rows.map(r=>routine(r,"saved-routines")):<p>No routines saved.</p>}</Disclosure></>}
 </CommandCenterShell>
}
