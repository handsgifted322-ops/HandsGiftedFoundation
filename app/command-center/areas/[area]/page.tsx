import {notFound,redirect} from "next/navigation";
import {workAreas,areaHref} from "../../_lib/work-areas";
export const dynamic="force-dynamic";
export default async function AreaPage({params}:{params:Promise<{area:string}>}){
 const {area:id}=await params;
 if(!workAreas.some(a=>a.id===id))notFound();
 redirect(areaHref(id));
}
