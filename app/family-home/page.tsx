import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { audiences, studyHref } from "../../lib/audienceStudies";
import { studyUnits } from "../../lib/studyUnits";
const paths=audiences["family-home"].topics;
export default function Page(){return <main className="hg-clean-home"><SiteHeader/>
 <section className="hg-path-hero hg-family-path"><div><span className="hg-kicker">Hands Gifted Family &amp; Home</span><h1>Build a home that works for the people living in it.</h1><p>Practical help for routines, meals, home care, family connection, and responsible stewardship.</p></div><div className="hg-path-image"/></section>
 <section className="hg-path-body"><div className="hg-clean-heading"><h2>What does your household need?</h2><span>Choose one area.</span></div><div className="hg-women-grid">{paths.map(([slug,t,d])=><a className="hg-women-card hg-women-link-card" key={slug} href={studyHref("family-home",slug)}><h3>{t}</h3><p>{d}</p><strong>{studyUnits["family-home/"+slug]?.length??0} lessons · Open study →</strong></a>)}</div></section>
 <section className="hg-path-callout"><h2>Start with the part of home life that needs attention now.</h2><p>You do not need a complete household overhaul. Choose one useful routine or skill, practice it, and build from there.</p></section><SiteFooter/></main>}