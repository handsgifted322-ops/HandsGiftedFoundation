import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../../../components/SiteHeader";
import { SiteFooter } from "../../../../components/SiteFooter";
import { getStudyArea, studyAreas } from "../../../../lib/bibleStudies";
import { getStudyFocuses } from "../../../../lib/bibleStudyFocuses";
import { StudyQuiz, PrintStudy } from "../../../../components/StudyQuiz";
import { familyScriptureBreakdowns } from "../../../../lib/familyScriptureBreakdowns";
type Props={params:Promise<{slug:string;focus:string}>};
export function generateStaticParams(){return studyAreas.flatMap(area=>[...getStudyFocuses(area.slug).map(([focus])=>({slug:area.slug,focus})),{slug:area.slug,focus:"review"}]);}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug,focus}=await params;const area=getStudyArea(slug);const item=getStudyFocuses(slug).find(([id])=>id===focus);return area&&(item||focus==="review")?{title:(item?item[1]:area.title+" review")+" | Hands Gifted",description:item?item[3]:area.summary,alternates:{canonical:"/bible-faith/"+slug+"/"+focus}}:{};}
export default async function Page({params}:Props){
 const {slug,focus}=await params;const area=getStudyArea(slug);if(!area)notFound();const base="/bible-faith/"+slug;const focuses=getStudyFocuses(slug);const index=focuses.findIndex(([id])=>id===focus);const isReview=focus==="review";if(!isReview&&index<0)notFound();const item=focuses[index];const title=isReview?area.title+" — Review & Quiz":item[1];
 return <main className="hg-clean-home hg-study-page"><SiteHeader/><section className="hg-study-hero"><nav className="hg-study-breadcrumb" aria-label="Breadcrumb"><a href="/bible-faith">Bible &amp; Faith</a><span aria-hidden="true"> / </span><a href={base}>{area.title}</a></nav><h1>{title}</h1><p>{isReview?area.goal:"Focus "+(index+1)+" of "+focuses.length+" · Read, reflect, apply"}</p><div className="hg-study-actions"><a className="hg-home-primary" href="#study-readings">Begin studying</a><PrintStudy/></div></section><div className="hg-study-content">
 {isReview?<>
   <section id="study-readings" className="hg-study-part" aria-labelledby="study-readings-title">
    <h2 id="study-readings-title">Scripture readings</h2>
    <p>King James Version (traditional spelling). Read each full passage in your Bible; the quotations below are selected excerpts. Notes are study prompts, not scripture.</p>
    <div className="hg-study-grid">{area.readings.map(([reference,excerpt,note])=><article className="hg-study-note" key={reference}><h3>{reference}</h3>{excerpt&&<blockquote>“{excerpt}”</blockquote>}<p>{note}</p></article>)}</div>
   </section>
   <section className="hg-study-part hg-study-apocrypha" aria-labelledby="study-apocrypha-title">
    <h2 id="study-apocrypha-title">Apocrypha reading</h2><h3>{area.apocrypha[0]}</h3><p>{area.apocrypha[1]}</p><p className="hg-study-muted">Use a KJV edition that includes the Apocrypha for this reading.</p>
   </section>
   <section className="hg-study-part" aria-labelledby="study-precepts-title">
    <h2 id="study-precepts-title">Supporting precepts</h2><p>Compare these passages in their surrounding context.</p>
    <ul className="hg-study-precepts">{area.precepts.map(ref=><li key={ref}>{ref}</li>)}</ul>
    <h3>Principle</h3><p>{area.principle}</p>
   </section>
   <section className="hg-study-part" aria-labelledby="study-app-title"><h2 id="study-app-title">Practical application</h2><ol className="hg-study-steps">{area.application.map(step=><li key={step}>{step}</li>)}</ol></section>
   <section className="hg-study-part" aria-labelledby="study-discussion-title"><h2 id="study-discussion-title">Study and discussion questions</h2><p>Answer in your own words, referring back to the passage.</p><ol className="hg-study-questions">{area.questions.map(q=><li key={q}>{q}<div className="hg-study-writing-lines" aria-hidden="true"/></li>)}</ol></section>
   <StudyQuiz key={area.slug} questions={area.quiz}/>
   <section className="hg-study-print-notes" aria-label="Study notes"><h2>Study notes</h2><p>Passage, context, precepts, principle and application:</p><div className="hg-study-writing-lines hg-study-extra-lines" aria-hidden="true"/></section>

</>:<><section id="study-readings" className="hg-study-part"><h2>Read &amp; understand</h2>{slug==="family-home"?<div className="hg-selector-review-content">{item[2].map(reference=>{const detail=familyScriptureBreakdowns[reference];return <details key={reference} className="hg-selector-review"><summary>{reference} — Scripture breakdown</summary><div className="hg-selector-review-content">{detail&&<><h3>{detail[0]} · KJV excerpt</h3><blockquote>“{detail[1]}”</blockquote><h3>Meaning &amp; context</h3><p>{detail[2]}</p></>}<p>Read the full passage and record one action or question.</p></div></details>})}</div>:<ul className="hg-study-precepts">{item[2].map(reference=><li key={reference}>{reference}</li>)}</ul>}<p>Read each full passage in context in the KJV, including the Apocrypha when listed.</p><h3>Study principle</h3><p>{item[3]}</p></section><section className="hg-study-part"><h2>Practice the study</h2><ol className="hg-study-steps"><li>Read the first passage and write one key instruction in your own words.</li><li>Compare the supporting passages; note what they add to your understanding.</li><li>{item[5]}</li></ol></section><section className="hg-study-part"><h2>Reflect &amp; discuss</h2><p>{item[4]}</p><div className="hg-study-writing-lines" aria-hidden="true"/><p>What will you practice this week, and how will you review your progress?</p><div className="hg-study-writing-lines" aria-hidden="true"/></section></>}
 <nav className="hg-study-next" aria-label="Study navigation"><h2>Continue studying</h2><div>{!isReview&&index>0&&<a href={base+"/"+focuses[index-1][0]}>← Previous focus</a>}{!isReview&&index+1<focuses.length&&<a href={base+"/"+focuses[index+1][0]}>Next focus →</a>}{!isReview&&<a href={base+"/review"}>Review &amp; quiz →</a>}<a href={base}>All focuses in {area.title} →</a></div><a href="/bible-faith">← All study areas</a></nav></div><SiteFooter/></main>;
}
