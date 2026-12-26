import type {Metadata} from "next";
import Link from "next/link";
import {Disclosure} from "../_components/Disclosure";
import {AreaTools} from "../_components/AreaTools";
import {CommandCenterShell} from "../_components/CommandCenterShell";
import {accessMessage,getCommandAccess} from "../_lib/access";
import {createSupabaseServerClient} from "../../../lib/supabase/server";
import styles from "../command-center.module.css";
import kitchen from "../kitchen/kitchen.module.css";
import {PrintButton} from "../kitchen/PrintButton";
import {checklistNames,sharedNames,localDay,prefix,readSteps,validDay} from "./model";
import {markChecklist,prepareChecklists} from "./actions";

export const metadata:Metadata={title:"Children’s Checklists | Hands Gifted Command Center",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
type Member={id:string;display_name:string};
type Task={id:string;member_id:string;title:string;status:string;notes:string};
const messages:Record<string,string>={prepared:"Checklists prepared for this date.",saved:"Progress saved.",failed:"The operation could not be completed. No progress was assumed.",invalid:"Check the date or task.",denied:"Parent access required."};
export default async function ChecklistsPage({searchParams}:{searchParams:Promise<{day?:string;notice?:string}>}){
 const params=await searchParams;
 const day=params.day&&validDay(params.day)?params.day:localDay();
 const access=await getCommandAccess();
 if(access.state!=="ready"||!["owner","admin"].includes(access.role)){
 const m=access.state==="ready"?{title:"Parent access required",body:"This screen contains private family information."}:accessMessage(access.state);
 return <CommandCenterShell active="area" context="family"><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p><Link href="/family">Family sign in</Link></section></CommandCenterShell>
 }
 const supabase=await createSupabaseServerClient();
 const org=access.organizationId;
 const [members,assignments,sops]=await Promise.all([
 supabase.from("household_members").select("id,display_name").eq("organization_id",org).eq("household_role","child").eq("is_active",true).order("display_name"),
 supabase.from("household_assignments").select("id,member_id,title,status,notes").eq("organization_id",org).eq("assignment_date",day).eq("assignment_type","routine").in("notes",[prefix+"morning",prefix+"bedtime",prefix+"daily",prefix+"prep"]).order("title"),
 supabase.from("household_sops").select("title,steps,scripture_reference").eq("organization_id",org).eq("active",true).in("title",[...checklistNames,...sharedNames].map(x=>x[1]))
 ]);
 const kids=(members.data??[]) as Member[];
 const tasks=(assignments.data??[]) as Task[];
 return <CommandCenterShell active="area" context="family"><div className={styles.pageTitle}><div className={styles.eyebrow}>Personal responsibility</div><h1>Household</h1><p>Morning, bedtime, household reset and Sabbath preparation. Completion is stored by date and family member.</p></div>
 <AreaTools links={[["Children & school","/command-center/school"],["Weekly chores","/command-center/household"],["Food & kitchen","/command-center/kitchen"],["Care schedule","/command-center/kitchen?view=routine"]]}/>
 <div className={kitchen.goldBand}><strong>{tasks.filter(t=>t.status==="complete").length} of {tasks.length} checked</strong><span>Let all things be done decently and in order. — 1 Corinthians 14:40</span></div>
 {params.notice&&messages[params.notice]?<div role="status" className={styles.notice}>{messages[params.notice]}</div>:null}
 {members.error||assignments.error||sops.error?<div role="alert" className={styles.notice}>Some records could not be loaded; no missing progress is assumed.</div>:null}
 <div className={kitchen.tools}><form method="get" className={kitchen.form}><label>Checklist date<input type="date" name="day" defaultValue={day} required/></label><button className={styles.button}>Open date</button></form><form action={prepareChecklists}><input type="hidden" name="day" value={day}/><button className={styles.button}>Prepare daily checklists</button></form><PrintButton label="Print checklists"/></div>
 {sharedNames.map(([type,title])=>{const list=tasks.filter(t=>t.notes===prefix+type);const template=readSteps(sops.data?.find(s=>s.title===title)?.steps);return <Disclosure title={type==="daily"?"Household daily checklist":"Friday Sabbath preparation"} key={type} id={type==="prep"?"sabbath-prep":"household-reset"} icon={type==="prep"?"📖":"🏠"} name="checklist-groups" open={type==="daily"} meta={list.length?list.filter(t=>t.status==="complete").length+"/"+list.length:template.length+" steps"}><div className={kitchen.item}>{type==="prep"&&new Date(day+"T12:00:00Z").getUTCDay()!==5?<p>Select Friday’s date to track the weekly checklist; use the template for preparation beforehand.</p>:null}{list.length?list.map(t=><form key={t.id} action={markChecklist} className={kitchen.checkRow}><input type="hidden" name="day" value={day}/><input type="hidden" name="id" value={t.id}/><input type="hidden" name="complete" value={t.status==="complete"?"no":"yes"}/><button className={styles.button}>{t.status==="complete"?"✓ Done":"Mark done"}</button><span><span className={kitchen.printMark}>{t.status==="complete"?"✓ ":"□ "}</span>{t.title}</span></form>):template.map((step,i)=><p key={i}>□ {step}</p>)}</div></Disclosure>})}
 {kids.map(k=><Disclosure title={k.display_name} key={k.id} icon="🎒" name="checklist-groups" meta={tasks.filter(t=>t.member_id===k.id&&t.status==="complete").length+" done"}>
 {checklistNames.map(([type,title])=>{const list=tasks.filter(t=>t.member_id===k.id&&t.notes===prefix+type);const template=readSteps(sops.data?.find(s=>s.title===title)?.steps);return <Disclosure title={type==="morning"?"Morning routine":"Bedtime routine"} key={type} name={"child-routines-"+k.id} meta={list.length?list.filter(t=>t.status==="complete").length+"/"+list.length:template.length+" steps"}>{list.length?list.map(t=><form key={t.id} action={markChecklist} className={kitchen.checkRow}><input type="hidden" name="day" value={day}/><input type="hidden" name="id" value={t.id}/><input type="hidden" name="complete" value={t.status==="complete"?"no":"yes"}/><button className={styles.button} aria-label={(t.status==="complete"?"Reopen ":"Complete ")+t.title}>{t.status==="complete"?"✓ Done":"Mark done"}</button><span><span className={kitchen.printMark}>{t.status==="complete"?"✓ ":"□ "}</span>{t.title}</span></form>):template.map((step,i)=><p key={i}>□ {step}</p>)}{!list.length&&!template.length?<p>Template not available.</p>:null}</Disclosure>})}
 </Disclosure>)}
 </CommandCenterShell>
}
