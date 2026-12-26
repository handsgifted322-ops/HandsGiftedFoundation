import { createSupabaseServerClient } from "../../../lib/supabase/server";
import {AreaTools} from "../_components/AreaTools";
import {Disclosure} from "../_components/Disclosure";
import { CommandCenterShell, normalizeContext } from "../_components/CommandCenterShell";
import { accessMessage, getCommandAccess } from "../_lib/access";
import {isWebsiteProject} from "../_lib/work-areas";
import styles from "../command-center.module.css";

export default async function ProjectsPage({searchParams}:{searchParams:Promise<{context?:string;focus?:string}>}){
 const params=await searchParams; const context=normalizeContext(params.context); const website=params.focus==="website";const ceo=params.focus==="ceo"; const access=await getCommandAccess();
 if(access.state!=="ready"||((website||ceo)&&access.role!=="owner")){const m=access.state==="ready"?{title:"Owner access required",body:"Business and website records are restricted to the owner."}:accessMessage(access.state);return <CommandCenterShell active="projects" context={context}><section className={styles.access}><h1>{m.title}</h1><p>{m.body}</p></section></CommandCenterShell>}
 const supabase=await createSupabaseServerClient();
 const {data,error}=await supabase.from("projects").select("id,name,description,status,priority,due_at,initiative_state").eq("organization_id",access.organizationId).not("status","in",'("complete","completed","archived")').order("updated_at",{ascending:false}).limit(40);
 let rows=data??[];
 if(website) rows=rows.filter(r=>isWebsiteProject(r.name));
 else if(context==="family") rows=rows.filter((r:any)=>/family|household|academy|food|school/i.test(`${r.name} ${r.description??""}`));
 if(context==="personal") rows=rows.filter((r:any)=>/personal|faith|sabbath|holy|founder/i.test(`${r.name} ${r.description??""}`));
 if(context==="business") rows=rows.filter((r:any)=>!/family|household|academy|school|housing|rent|shelter|utility|evict|transport/i.test(`${r.name} ${r.description??""}`));
 return <CommandCenterShell active={website||ceo?"area":"projects"} context={context}><div className={styles.pageTitle}><div className={styles.eyebrow}>Outcomes, not loose tasks</div><h1>{website?"Website Development":params.focus==="ceo"?"Hands Gifted CEO":"Projects"}</h1><p>{website?"Website projects, drafts and deployment status.":ceo?"Business projects, priorities and content work.":"Active projects."}</p></div>{website?<AreaTools links={[["Website content drafts","/command-center/content"],["Live website health","/command-center/system-health"],["Public website","/"]]}/>:ceo?<AreaTools links={[["Create / route work","/command-center/inbox"],["Content management","/command-center/content"],["Business operations","/command-center/operations"],["Resources","/command-center/resources"]]}/>:null}{error?<p role="alert">Project records could not be loaded.</p>:null}<div className={styles.sectionHeader}><h2>Active portfolio</h2><span className={styles.count}>{rows.length}</span></div>{rows.length?rows.map((r,index)=><Disclosure key={r.id} title={r.name} open={index===0} icon="▣" meta={String(r.status??"active").replaceAll("_"," ")} name="active-projects"><p>{r.description||"No project description has been saved."}</p><p>{r.initiative_state??"Project"} · {r.priority??"normal"} priority · {r.due_at?new Date(r.due_at).toLocaleDateString():"No fixed deadline"}</p><a className={styles.primaryAction} href={website?"/command-center/system-health":"/command-center/operations"}>{website?"Deployment status":"Business operations"} →</a></Disclosure>):<p className={styles.empty}>No matching active projects.</p>}</CommandCenterShell>
}
