import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudyNavigation } from "../../../components/StudyNavigation";
import { getStudyArea, studyAreas } from "../../../lib/bibleStudies";
import { getStudyFocuses, studyFocusId } from "../../../lib/bibleStudyFocuses";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return studyAreas.map(area=>({slug:area.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const area=getStudyArea((await params).slug);return area?{title:area.title+" | Hands Gifted Bible & Faith",description:area.summary,alternates:{canonical:"/bible-faith/"+area.slug}}:{};}
export default async function Page({params}:Props){const area=getStudyArea((await params).slug);if(!area)notFound();const base="/bible-faith/"+area.slug;return <StudyNavigation eyebrow="Bible & Faith" title={area.title} question="Choose a main focus" breadcrumb={{title:"All Bible study areas",href:"/bible-faith"}} choices={[...(area.slug==="women-in-scripture"?[{title:"Choose a woman to study",href:base+"/people",label:"Search and browse 190 women and profiles"}]:[]),...getStudyFocuses(area.slug).map(([id,title],index)=>({title:(index+1)+". "+title,href:base+"/"+id,id:studyFocusId(id),label:"Open guided study"}))]} secondary={[{title:"Study area review & quiz",href:base+"/review",label:"Core readings, practical application and quiz"}]}/>;}
