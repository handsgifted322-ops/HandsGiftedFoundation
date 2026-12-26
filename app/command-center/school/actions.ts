"use server";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {getCommandAccess} from "../_lib/access";
import {createSupabaseServerClient} from "../../../lib/supabase/server";
const path="/command-center/school";
const go=(kind:string)=>redirect(path+"?notice="+kind);
export async function updateFamilySchedule(form:FormData){
 const access=await getCommandAccess();
 if(access.state!=="ready"||!["owner","admin"].includes(access.role))return go("denied");
 const id=String(form.get("id")??"");
 const memberId=String(form.get("member_id")??"");
 const keys=["school","grade","bus","return","weeknight","weekend","notes"] as const;
 const next=Object.fromEntries(keys.map(k=>[k,String(form.get(k)??"").trim()]));
 const uuid=/^[0-9a-f-]{36}$/i;
 if(!uuid.test(id)||!uuid.test(memberId)||next.school.length>120||next.grade.length>40||next.notes.length>1000||
 ["bus","return","weeknight","weekend"].some(k=>next[k]&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(next[k])))return go("invalid");
 const supabase=await createSupabaseServerClient();
 const {data:member,error:memberError}=await supabase.from("household_members").select("id").eq("organization_id",access.organizationId).eq("id",memberId).eq("household_role","child").eq("is_active",true).maybeSingle();
 if(memberError||!member)return go("denied");
 const {data:record,error}=await supabase.from("school_records").select("source_metadata,updated_at").eq("id",id).eq("household_member_id",memberId).eq("record_type","school_profile").maybeSingle();
 if(error||!record)return go("failed");
 const metadata=record.source_metadata??{};
 const patch={...metadata,family_schedule:{...(metadata.family_schedule??{}),...next,source:"Parent schedule review"}};
 const query=supabase.from("school_records").update({source_metadata:patch,updated_at:new Date().toISOString()}).eq("id",id).eq("household_member_id",memberId).eq("record_type","school_profile");
 const {data:saved,error:saveError}=await (record.updated_at?query.eq("updated_at",record.updated_at):query.is("updated_at",null)).select("id").maybeSingle();
 if(saveError||!saved)return go("failed");
 revalidatePath(path);
 return go("saved");
}
