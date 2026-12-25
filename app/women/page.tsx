import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";

import { audiences, studyHref } from "../../lib/audienceStudies";
import { studyUnits } from "../../lib/studyUnits";
const paths=audiences.women.topics;
const starts=[
 ["My Faith","/bible-faith"],["My Home","/family-home"],["My Family","/family-home"],
 ["My Skills","/skills"],["My Personal Growth",studyHref("women","develop-gifts")]
] as const;

export default function WomenPage(){
 return <main className="hg-clean-home"><SiteHeader/>
  <section className="hg-women-hero">
   <div><span className="hg-kicker">Hands Gifted for Women</span><h1>Grow in faith. Build practical skills. Strengthen everyday life.</h1><p>Choose what you want to work on today. You do not have to change everything at once.</p><a className="hg-women-primary" href="#choose">Choose a starting point</a></div>
   <div className="hg-women-hero-image" role="img" aria-label="Women learning and developing practical skills"/>
  </section>

  <section id="choose" className="hg-clean-section hg-women-page">
   <div className="hg-clean-heading"><h2>What would you like to work on today?</h2><span>Choose one path.</span></div>
   <div className="hg-women-grid">{paths.map(([slug,title,description])=><a className="hg-women-card hg-women-link-card" href={studyHref("women",slug)} key={slug}><h3>{title}</h3><p>{description}</p><strong>{studyUnits["women/"+slug]?.length??0} lessons · Open study →</strong></a>)}</div>
  </section>

  <section id="start" className="hg-women-start">
   <div className="hg-clean-heading"><h2>Start Where I Am</h2><span>One manageable step.</span></div>
   <p className="hg-women-intro">What needs attention right now?</p>
   <div className="hg-start-options">{starts.map(([label,href])=><a href={href} key={label}>{label}</a>)}</div>
   <div className="hg-start-example"><strong>Need help with your home?</strong><p>Begin with one useful action: a 15-minute reset, a simple household checklist, meal planning, a weekly routine, or one home-care skill.</p><a href="/family-home">Go to Family &amp; Home →</a></div>
  </section>

  <section id="develop" className="hg-women-develop">
   <div><span className="hg-kicker">Develop My Gifts</span><h2>Notice it. Learn it. Practice it. Build the skill.</h2><p>Start with an interest or ability you already have—or something you have always wanted to learn. Choose one skill, find a beginner resource, practice it, and keep building from there.</p></div>
   <div className="hg-women-process"><span>Need</span><b>→</b><span>Learn</span><b>→</b><span>Practice</span><b>→</b><span>Build the Skill</span><b>→</b><span>Biblical Connection</span></div>
  </section>
  <SiteFooter/>
 </main>;
}