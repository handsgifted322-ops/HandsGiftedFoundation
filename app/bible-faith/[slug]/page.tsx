import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { getStudyArea, studyAreas } from "../../../lib/bibleStudies";
import { getStudyFocuses, studyFocusId } from "../../../lib/bibleStudyFocuses";
import { StudyQuiz, PrintStudy } from "../../../components/StudyQuiz";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams(){return studyAreas.map(area=>({slug:area.slug}));}
export async function generateMetadata({params}: Props):Promise<Metadata>{
 const area=getStudyArea((await params).slug);
 return area ? {title:area.title+" | Hands Gifted Bible & Faith",description:area.summary,alternates:{canonical:"/bible-faith/"+area.slug}} : {};
}
export default async function StudyPage({params}:Props){
 const area=getStudyArea((await params).slug); if(!area) notFound();
 const focuses=getStudyFocuses(area.slug);
 return <main className="hg-clean-home hg-study-page">
  <SiteHeader/>
  <section className="hg-study-hero">
   <nav className="hg-study-breadcrumb" aria-label="Breadcrumb"><a href="/bible-faith">Bible &amp; Faith</a><span aria-hidden="true"> / </span><span>{area.title}</span></nav>
   <h1>{area.title}</h1>
   <p>{area.goal}</p>
   <div className="hg-study-actions"><a className="hg-home-primary" href="#main-focuses">Choose a main focus</a><PrintStudy/></div>
  </section>
  <div className="hg-study-content">
   <section id="main-focuses" className="hg-study-part hg-focus-index" aria-labelledby="focus-title">
    <h2 id="focus-title">Main focuses</h2>
    <p>Choose a topic to open its guided reading and practical application.</p>
    <ul className="hg-focus-index-grid">{focuses.map(([id,title,references])=><li key={id}><a href={"#"+studyFocusId(id)}><strong>{title}</strong><span>{references[0]}</span><span aria-hidden="true" className="hg-focus-link-arrow">→</span></a></li>)}</ul>
   </section>
   <section className="hg-focus-lessons" aria-label="Guided focus studies">
    {focuses.map(([id,title,references,principle,question,application])=><article id={studyFocusId(id)} className="hg-study-part hg-focus-lesson" key={id}>
     <h2>{title}</h2>
     <h3>Scripture and supporting precepts</h3><ul className="hg-study-precepts">{references.map(reference=><li key={reference}>{reference}</li>)}</ul>
     <p>Read the full passages in the KJV (including the Apocrypha when listed), then compare their contexts.</p>
     <h3>Study principle</h3><p>{principle}</p>
     <h3>Reflect and discuss</h3><p>{question}</p><div className="hg-study-writing-lines" aria-hidden="true"/>
     <h3>Put it into practice</h3><p>{application}</p>
     <a className="hg-focus-back" href="#main-focuses">← Back to main focuses</a>
    </article>)}
   </section>
   <section className="hg-focus-overview-title"><h2>Study area review</h2><p>Continue with the core readings, discussion questions and review quiz for the full study area.</p></section>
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
   <nav className="hg-study-next" aria-label="Other study areas"><h2>Continue studying</h2><div>{studyAreas.filter(item=>item.slug!==area.slug).map(item=><a key={item.slug} href={"/bible-faith/"+item.slug}>{item.title} <span aria-hidden="true">→</span></a>)}</div><a href="/bible-faith" className="hg-study-back">← All study areas</a></nav>
  </div>
  <SiteFooter/>
 </main>;
}
