import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../../../../components/SiteHeader";
import { SiteFooter } from "../../../../../components/SiteFooter";
import { PrintStudy } from "../../../../../components/StudyQuiz";
import { audiences, studyHref } from "../../../../../lib/audienceStudies";
import { studyUnits, unitId } from "../../../../../lib/studyUnits";
type Props={params:Promise<{audience:string;topic:string;unit:string}>};
function getUnit(audience:string,topic:string,unit:string){
 const group=audiences[audience];const course=group?.topics.find(([slug])=>slug===topic);const units=studyUnits[audience+"/"+topic]??[];
 const index=units.findIndex((_,i)=>unitId(i)===unit);if(!group||!course||index<0)return null;
 return {group,course,units,index,data:units[index],base:studyHref(audience,topic)};
}
export function generateStaticParams(){return Object.entries(studyUnits).flatMap(([key,units])=>{const [audience,topic]=key.split("/");return units.map((_,index)=>({audience,topic,unit:unitId(index)}));});}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {audience,topic,unit}=await params;const chosen=getUnit(audience,topic,unit);return chosen?{title:chosen.data[0]+" | Hands Gifted",description:chosen.data[2],alternates:{canonical:chosen.base+"/"+unit}}:{};}
export default async function UnitPage({params}:Props){const {audience,topic,unit}=await params;const chosen=getUnit(audience,topic,unit);if(!chosen)notFound();const {group,course,units,index,data,base}=chosen;const [title,refs,teaching,practice,questions]=data;
return <main className="hg-clean-home hg-study-page"><SiteHeader/>
<section className="hg-study-hero"><nav className="hg-study-breadcrumb" aria-label="Breadcrumb"><a href={group.route}>{group.label}</a><span aria-hidden="true"> / </span><a href={base}>{course[1]}</a><span aria-hidden="true"> / </span><span>Lesson {index+1}</span></nav><p className="hg-study-muted">Lesson {index+1} of {units.length}</p><h1>{title}</h1><p>{course[1]} · Scripture, practice and reflection</p><div className="hg-study-actions"><a className="hg-home-primary" href="#readings">Begin reading</a><PrintStudy/></div></section>
<div className="hg-study-content"><section id="readings" className="hg-study-part"><h2>Read &amp; understand</h2><p>Read each full passage in context in the King James Version, including the Apocrypha when listed.</p><ul className="hg-study-precepts">{refs.split("; ").map(ref=><li key={ref}>{ref}</li>)}</ul><h3>Teaching &amp; application</h3><p>{teaching}</p><p className="hg-study-muted">This explanation is a study note, not scripture. Compare the passages carefully and write down what you understand.</p></section>
<section className="hg-study-part"><h2>Practice exercises</h2><ol className="hg-study-steps">{practice.split("; ").map(step=><li key={step}>{step}</li>)}</ol><p>Use your notebook to record what you practiced, what you learned, and one next step.</p></section>
<section className="hg-study-part"><h2>Reflect &amp; discuss</h2><ol className="hg-study-questions">{questions.split("; ").map(q=><li key={q}>{q}<div className="hg-study-writing-lines" aria-hidden="true"/></li>)}</ol></section>
<nav className="hg-study-next" aria-label="Lesson navigation"><h2>Continue your study</h2><div>{index>0&&<a href={base+"/"+unitId(index-1)}>← Previous lesson: {units[index-1][0]}</a>}{index+1<units.length&&<a href={base+"/"+unitId(index+1)}>Next lesson: {units[index+1][0]} →</a>}<a href={base+"#lesson"}>All lessons in {course[1]} →</a></div><a href={group.route}>← Back to {group.label}</a></nav></div><SiteFooter/></main>;}
