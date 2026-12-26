import {Disclosure} from "../_components/Disclosure";
import { createSupabaseServerClient } from "../../../lib/supabase/server";
import {AreaTools} from "../_components/AreaTools";
import { CommandCenterShell, normalizeContext } from "../_components/CommandCenterShell";
import { accessMessage, getCommandAccess } from "../_lib/access";
import { captureWork } from "../actions";
import styles from "../command-center.module.css";

type Row={id:string;title:string;status:string;priority:string|null;due_at:string|null;created_at:string};
const fieldStyle={width:"100%",minHeight:42,border:"1px solid #cec7d0",borderRadius:10,padding:"9px 10px",background:"#fff",color:"#28222b"} as const;

export default async function InboxPage({searchParams}:{searchParams:Promise<{context?:string;focus?:string}>}){
 const params=await searchParams;const context=normalizeContext(params.context);const communication=params.focus==="communication"; const access=await getCommandAccess();
 if(access.state!=="ready"){const m=accessMessage(access.state);return <CommandCenterShell active="inbox" context={context}><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p></section></CommandCenterShell>}
 const supabase=await createSupabaseServerClient();
 const {data,error}=await supabase.from("tasks").select("id,title,status,priority,due_at,created_at").eq("organization_id",access.organizationId).not("status","in",'("complete","completed","archived")').order("created_at",{ascending:false}).limit(30);
 const records=(data??[]) as Row[];
 const related=communication?await supabase.from("project_context_entries").select("id,title,area,source_ref,approval_status").eq("organization_id",access.organizationId).in("area",["waiting_followup","approvals"]).order("updated_at",{ascending:false}).limit(40):null;
 const tracked=new Set((related?.data??[]).map(r=>r.source_ref));
 const rows=communication?records.filter(r=>tracked.has(r.id)||/follow.?up|call|email|message|reply|contact/i.test(r.title)):records;
 return <CommandCenterShell active="inbox" context={context}>
  <div className={styles.pageTitle}><div className={styles.eyebrow}>Capture → classify → route → execute</div><h1>{communication?"Communication Hub":"Inbox & Triage"}</h1><p>{communication?"Saved messages, callbacks, follow-ups and approvals. This is not a live email inbox.":"Capture and route open work."}</p></div>
  {communication?<AreaTools links={[["Waiting for replies","/command-center/waiting"],["Approvals","/command-center/approvals"]]}/>:null}
 {error||related?.error?<p role="alert">Some saved records could not be loaded.</p>:null}
 <Disclosure title="Capture a message or task" id="capture" name="inbox-tools" printExpand={false}><form action={captureWork} className={styles.capturePanel}>
    <label htmlFor="capture-title">What needs attention?</label>
    <textarea id="capture-title" name="title" required maxLength={240} placeholder="Example: Confirm rent payment posted and save the receipt."/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10,marginTop:12}}>
      <label>Area<select name="area" defaultValue={communication?"waiting_followup":"general"} style={fieldStyle}>
        <option value="general">General / triage</option><option value="household_operations">Household operations</option><option value="children_school">Children & school</option><option value="family_calendar">Family calendar</option><option value="housing_stability">Housing & stability</option><option value="transportation_work">Transportation & work</option><option value="assistance_case_management">Assistance / case management</option><option value="faith_family_rhythm">Faith & family rhythm</option><option value="family_academy">Family Academy</option><option value="hands_gifted_ceo">Hands Gifted CEO</option><option value="projects_rd">Projects / R&D</option><option value="private_owner_records">Private owner records</option><option value="sop_routines">SOP & routines</option><option value="waiting_followup">Waiting / follow-up</option><option value="approvals">Approvals</option><option value="system_health">System health</option>
      </select></label>
      <label>Privacy<select name="privacy" defaultValue="private" style={fieldStyle}><option value="internal">Internal</option><option value="private">Private</option><option value="owner_only">Owner only</option></select></label>
      <label>Priority<select name="priority" defaultValue="normal" style={fieldStyle}><option value="low">Low</option><option value="normal">Normal</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></label>
      <label>Due date<input name="due_at" type="date" style={fieldStyle}/></label>
    </div>
    <div className={styles.buttonRow}><button className={styles.button} type="submit">Save & Route</button><button className={styles.button+" "+styles.buttonSecondary} type="reset">Clear</button></div>
  </form></Disclosure>
  <Disclosure title="Open work" meta={String(rows.length)} name="inbox-tools">{rows.length?rows.map(r=><div className={styles.row} key={r.id}><span className={styles.severity+" "+(r.priority==="urgent"?styles.critical:r.priority==="high"?styles.attention:styles.neutral)}/><div className={styles.rowMain}><div className={styles.rowReason}>{r.status.replaceAll("_"," ")}</div><div className={styles.rowTitle}>{r.title}</div><div className={styles.rowMeta}><span>{r.priority??"normal"}</span><span>{r.due_at?new Date(r.due_at).toLocaleDateString():"Needs routing"}</span></div></div><a className={styles.primaryAction+" "+styles.secondaryAction} href="/command-center/operations">Triage</a></div>):<div className={styles.empty}>Inbox clear. New captures will appear here.</div>}</Disclosure>
 </CommandCenterShell>
}
