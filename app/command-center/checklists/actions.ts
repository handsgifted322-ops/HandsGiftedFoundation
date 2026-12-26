"use server";

import {createHash} from "node:crypto";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {createSupabaseServerClient} from "../../../lib/supabase/server";
import {getCommandAccess} from "../_lib/access";
import {checklistNames,sharedNames,prefix,readSteps,validDay} from "./model";

const base="/command-center/checklists";
const go=(date:string,n:string)=>redirect(base+"?day="+encodeURIComponent(date)+"&notice="+n);

export async function prepareChecklists(form:FormData){
 const day=String(form.get("day")??"");
 if(!validDay(day)) return go("","invalid");
 const access=await getCommandAccess();
 if(access.state!=="ready"||!["owner","admin"].includes(access.role))return go(day,"denied");
 const supabase=await createSupabaseServerClient();
 const org=access.organizationId;
 const [members,parent,sops]=await Promise.all([
  supabase.from("household_members").select("id").eq("organization_id",org).eq("household_role","child").eq("is_active",true),
  supabase.from("household_members").select("id").eq("organization_id",org).eq("user_id",access.userId).eq("household_role","parent").eq("is_active",true).maybeSingle(),
  supabase.from("household_sops").select("title,steps").eq("organization_id",org).eq("active",true).in("title",[...checklistNames,...sharedNames].map(x=>x[1]))
 ]);
 if(members.error||parent.error||sops.error||!members.data?.length||!sops.data?.length)return go(day,"failed");
 const makeRows=(memberId:string,templates:readonly (readonly [string,string])[])=>templates.flatMap(([type,title])=>{
  const steps=readSteps(sops.data.find(s=>s.title===title)?.steps);
  return steps.map((instruction,i)=>{
   const hex=createHash("sha256").update([org,memberId,day,type,i,instruction].join("|")).digest("hex");
   const id=hex.slice(0,8)+"-"+hex.slice(8,12)+"-5"+hex.slice(13,16)+"-a"+hex.slice(17,20)+"-"+hex.slice(20,32);
   return {id,organization_id:org,member_id:memberId,assignment_date:day,title:(type==="morning"?"Morning":type==="bedtime"?"Bedtime":type==="daily"?"Household":"Sabbath prep")+" "+(i+1)+": "+instruction,instructions:instruction,assignment_type:"routine",status:"not_started",parent_check_status:"not_checked",notes:prefix+type};
  })
 });
 const rows=members.data.flatMap(member=>makeRows(member.id,checklistNames));
 if(parent.data?.id) rows.push(...makeRows(parent.data.id,sharedNames.filter(([type])=>type==="daily"||new Date(day+"T12:00:00Z").getUTCDay()===5)));
 if(!rows.length) return go(day,"failed");
 const result=await supabase.from("household_assignments").upsert(rows,{onConflict:"id",ignoreDuplicates:true});
 if(result.error)return go(day,"failed");
 revalidatePath(base);
 revalidatePath("/family/dashboard");
 return go(day,"prepared");
}
export async function markChecklist(form:FormData){
 const day=String(form.get("day")??"");
 const id=String(form.get("id")??"");
 const complete=form.get("complete")==="yes";
 if(!validDay(day)||!/^([0-9a-f]{8}-){1}[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return go(day,"invalid");
 const access=await getCommandAccess();
 if(access.state!=="ready"||!["owner","admin"].includes(access.role))return go(day,"denied");
 const supabase=await createSupabaseServerClient();
 const {data,error}=await supabase.from("household_assignments").update({status:complete?"complete":"not_started",parent_check_status:complete?"pass":"not_checked",completed_at:complete?new Date().toISOString():null,updated_at:new Date().toISOString()})
 .eq("organization_id",access.organizationId).eq("id",id).eq("assignment_date",day).eq("assignment_type","routine").in("notes",[prefix+"morning",prefix+"bedtime",prefix+"daily",prefix+"prep"]).select("id").maybeSingle();
 if(error||!data)return go(day,"failed");
 revalidatePath(base);
 revalidatePath("/family/dashboard");
 return go(day,"saved");
}
