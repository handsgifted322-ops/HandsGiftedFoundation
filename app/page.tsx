import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

const audiences=[
 ["women","Women","02_For_Women.webp"],["children","Children","03_For_Children.webp"],
 ["family","Family & Home","04_Family_and_Home.webp"],["faith","Bible & Faith","05_Bible_and_Faith.webp"],
] as const;
const skills=[
 ["Sewing & Mending","06_Sewing_and_Mending.webp","/skills/sewing#learn"],["Cooking & Food Preparation","07_Cooking_and_Food.webp","/skills/cooking#learn"],
 ["Hair & Braiding","08_Hair_and_Braiding.webp","/skills/braiding#learn"],["Gardening & Growing Food","09_Gardening.webp","/skills/gardening#learn"],
 ["Clothing Care","10_Clothing_Care.webp","/learn/children/life-skills"],["Home Care & Household Management","11_Home_Care.webp","/learn/family-home/home-care"],
 ["Crafts & Making","12_Crafts_and_Making.webp","/learn/children/creativity-gifts"],["Creative & Other Skills","13_Creative_Skills.webp","/learn/women/develop-gifts"],
] as const;
const resources=[
 ["Printable Learning Activities","14_Featured_Children.webp","/activities"],["Healthy Meal Ideas","15_Featured_Family_Meal.webp","/learn/family-home/meals-food"],
 ["Beginner Sewing Guide","16_Featured_Sewing.webp","/skills/sewing#learn"],["Understanding Proverbs 31","17_Featured_Bible.webp","/bible-faith/women-in-scripture#focus-proverbs-31"],
] as const;

export default function Home(){
 return <main className="hg-clean-home"><SiteHeader/>
  <section id="start-here" className="hg-home-intro" aria-labelledby="hg-home-title">
   <div className="hg-home-intro-copy">
    <p className="hg-home-kicker">Discover the gift. Build the skill.</p>
    <h1 id="hg-home-title">Building stronger families from the inside out.</h1>
    <p>Faith-centered practical education and household resources to help women and families build order, confidence and skills for everyday life.</p>
    <div className="hg-home-actions">
     <a className="hg-home-primary" href="#explore">Explore Hands Gifted</a>
     <a className="hg-home-secondary" href="/contact">Connect with us</a>
    </div>
   </div>
   <div className="hg-art hg-hero-art" aria-hidden="true"/>
  </section>

  <section id="explore" className="hg-clean-audiences" aria-label="Explore Hands Gifted">
   {audiences.map(([id,label,file])=><a key={id} id={id} href={id==="women"?"/women":id==="children"?"/children":id==="family"?"/family-home":"/bible-faith"} aria-label={"Explore "+label} className="hg-art hg-audience-art" style={{backgroundImage:`url('/images/hands-gifted/${file}')`}} />)}
  </section>

  <section id="mission" className="hg-home-purpose" aria-labelledby="hg-home-mission">
   <div>
    <h2 id="hg-home-mission">Our mission</h2>
    <p>Hands Gifted Foundation exists to help, connect, equip, teach and empower women, children and families through biblical wisdom, practical education, household stewardship and meaningful community connection.</p>
   </div>
   <div>
    <h2>Our vision</h2>
    <p>We envision families growing in faith, stability and self-reliance, with the skills, confidence and support to build a lasting legacy for future generations.</p>
   </div>
   <ul className="hg-home-values" aria-label="Our approach">
    {["Help","Connect","Equip","Teach","Empower"].map((value)=><li key={value}>{value}</li>)}
   </ul>
  </section>

  <section id="skills" className="hg-clean-section">
   <div className="hg-clean-heading"><h2>Skills of the Hands</h2><span>Practical skills for everyday life.</span></div>
   <div className="hg-clean-skills">{skills.map(([label,file,href])=><a key={label} href={href} className="hg-clean-skill"><div className="hg-art" style={{backgroundImage:`url('/images/hands-gifted/${file}')`}}/><span>{label}</span></a>)}</div>
  </section>

  <section id="resources" className="hg-clean-feature">
   <div className="hg-clean-resources"><div className="hg-clean-heading"><h2>Featured Resources</h2><span>Practical help for real life.</span></div>
    <div className="hg-clean-resource-grid">{resources.map(([label,file,href])=><a key={label} href={href} className="hg-clean-resource"><div className="hg-art" style={{backgroundImage:`url('/images/hands-gifted/${file}')`}}/><span>{label}</span></a>)}</div>
   </div>
   <a id="children-learning" href="/children" aria-label="Children and Learning" className="hg-art hg-children-art"/>
  </section>

  <a id="biblical-foundation" href="/bible-faith/biblical-foundation" className="hg-art hg-bible-art" aria-label="Study a Biblical Foundation for Everyday Life"/>
  <section id="founder" className="hg-home-founder" aria-labelledby="hg-home-founder-title">
   <div>
    <p className="hg-home-kicker">Founder &amp; CEO</p>
    <h2 id="hg-home-founder-title">Meet Princess Zahara</h2>
   </div>
   <div>
    <p>Princess Zahara founded Hands Gifted Foundation with a purpose: to help women and families build stronger homes through faith, wisdom, diligence and practical skills.</p>
    <p>Her vision is to make everyday learning meaningful, connect families with helpful resources and encourage generational growth. Hands Gifted begins with the home and the gifts we can develop and use in service to others.</p>
    <a className="hg-home-secondary" href="/contact">Connect with Hands Gifted</a>
   </div>
  </section>
  <section id="women-content" className="hg-anchor"/>
  <section id="children-content" className="hg-anchor"/><section id="family-content" className="hg-anchor"/><section id="faith-content" className="hg-anchor"/><section id="skills-content" className="hg-anchor"/><section id="resources-content" className="hg-anchor"/>
  <SiteFooter/>
 </main>;
}