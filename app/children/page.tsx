import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { audiences, studyHref } from "../../lib/audienceStudies";
import { studyUnits } from "../../lib/studyUnits";
const paths=audiences["children"].topics;
export default function Page(){return <main className="hg-clean-home"><SiteHeader/>
 <section className="hg-path-hero hg-children-path"><div><span className="hg-kicker">Hands Gifted for Children</span><h1>Learn. Practice. Discover what you can do.</h1><p>A family-guided place for children to strengthen learning, responsibility, practical skills, creativity, and faith.</p></div><div className="hg-path-image"/></section>
 <section className="hg-path-body"><div className="hg-clean-heading"><h2>Choose an area to grow</h2><span>Learn by doing.</span></div><div className="hg-women-grid">{paths.map(([slug,t,d])=><a className="hg-women-card hg-women-link-card" key={slug} href={studyHref("children",slug)}><h3>{t}</h3><p>{d}</p><strong>{studyUnits["children/"+slug]?.length??0} lessons · Open study →</strong></a>)}</div></section>
 <section className="hg-path-callout"><h2>Try one thing at a time.</h2><p>Read it. Try it. Practice it. Ask for help when you need it. Keep building the skill.</p></section><SiteFooter/></main>}