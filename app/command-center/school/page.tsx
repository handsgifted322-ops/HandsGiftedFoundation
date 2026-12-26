import type {Metadata} from "next";
import Link from "next/link";
import {getCommandAccess,accessMessage} from "../_lib/access";
import {Disclosure} from "../_components/Disclosure";
import {CommandCenterShell} from "../_components/CommandCenterShell";
import {createSupabaseServerClient} from "../../../lib/supabase/server";
import {updateFamilySchedule} from "./actions";
import styles from "../command-center.module.css";
import ui from "../kitchen/kitchen.module.css";
import {PrintButton} from "../kitchen/PrintButton";
export const metadata:Metadata={title:"Children & School | Hands Gifted Command Center",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
type Profile={id:string;household_member_id:string;school_name:string|null;source_metadata:{grade?:string;family_schedule?:Record<string,string>}|null};
const fields=[["school","Current school"],["grade","Grade"],["bus","Morning bus"],["return","Return home"],["weeknight","Weeknight room time"],["weekend","Weekend room time"],["notes","Schedule notes"]] as const;
const messages:Record<string,string>={saved:"Schedule saved.",failed:"The schedule could not be saved. Please refresh and try again.",invalid:"Check the values.",denied:"Parent access required."};
export default async function SchoolPage({searchParams}:{searchParams:Promise<{notice?:string}>}){
 const params=await searchParams;
 const access=await getCommandAccess();
 if(access.state!=="ready"||!["owner","admin"].includes(access.role)){const m=access.state==="ready"?{title:"Parent access required",body:"Private school schedules are available only to authorized parents."}:accessMessage(access.state);return <CommandCenterShell active="area" context="family"><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p><Link href="/family">Family sign in</Link></section></CommandCenterShell>}
 const supabase=await createSupabaseServerClient();
 const {data:children,error:memberError}=await supabase.from("household_members").select("id,display_name").eq("organization_id",access.organizationId).eq("household_role","child").eq("is_active",true).order("display_name");
 const ids=(children??[]).map(c=>c.id);
 const result=ids.length?await supabase.from("school_records").select("id,household_member_id,school_name,source_metadata").eq("record_type","school_profile").in("household_member_id",ids):{data:[],error:null};
 const profiles=(result.data??[]) as Profile[];
 const history=ids.length?await supabase.from("school_records").select("id,household_member_id,school_name,source_metadata").eq("record_type","school_profile_historical").in("household_member_id",ids):{data:[],error:null};
 return <CommandCenterShell active="area" context="family"><div className={styles.pageTitle}><div className={styles.eyebrow}>Private family information</div><h1>Children &amp; School</h1><p>Review school, bus, return-home and parent-approved room times. Select a child to expand their schedule.</p></div>
 <div className={ui.goldBand}><strong>School and bus schedules</strong><span>Confirm transport before the first day back.</span></div>
 {params.notice&&messages[params.notice]?<div role="status" className={styles.notice}>{messages[params.notice]}</div>:null}
 {memberError||result.error||history.error?<div role="alert" className={styles.notice}>School records could not be fully loaded.</div>:null}
 <div className={ui.tools}><PrintButton label="Print family schedules"/><Link href="/command-center/academy">Open family academy</Link><Link href="/command-center/checklists">Morning and bedtime checklists</Link></div>
 {(children??[]).map((child,index)=>{const matches=profiles.filter(p=>p.household_member_id===child.id);const p=matches.length===1?matches[0]:null;const schedule=p?.source_metadata?.family_schedule??{};return <Disclosure key={child.id} id={"child-"+child.id} title={child.display_name} icon="🎒" meta={p?"Schedule":"Check needed"} name="school-children" open={index===0}>{p?<div className={ui.item}><p><strong>{schedule.school||"Current school not confirmed"}</strong> · {schedule.grade||p.source_metadata?.grade||"Grade not entered"}</p><p>Bus: {schedule.bus||"Confirm"} · Home: {schedule.return||"Confirm"}</p><p>Weeknights: {schedule.weeknight||"Confirm"} · Weekends: {schedule.weekend||"Confirm"}</p>{schedule.notes?<p className={ui.notes}>{schedule.notes}</p>:null}<Disclosure title="Edit current schedule" printExpand={false}><form action={updateFamilySchedule} className={ui.form}><input type="hidden" name="id" value={p.id}/><input type="hidden" name="member_id" value={child.id}/>{fields.map(([key,label])=><label key={key} className={key==="notes"?ui.wide:undefined}>{label}{key==="notes"?<textarea name={key} defaultValue={schedule[key]??""} maxLength={1000}/>:<input name={key} type={["bus","return","weeknight","weekend"].includes(key)?"time":"text"} defaultValue={schedule[key]??""}/>}</label>)}<button className={styles.button}>Save schedule</button></form></Disclosure></div>:<p className={styles.empty}>A single approved school profile is needed before changes can be saved.</p>}</Disclosure>})}
 <Disclosure title="Previous school records" icon="📁" printExpand={false}>{(history.data??[]).map(r=><div className={ui.item} key={r.id}><strong>{children?.find(c=>c.id===r.household_member_id)?.display_name??"Previous student"}</strong><p>{r.school_name??"Prior school not specified"}</p><small>Historical reference only — not a current school placement.</small></div>)}{!history.data?.length&&!history.error?<p>No historical school profiles saved.</p>:null}</Disclosure>
 </CommandCenterShell>
}
