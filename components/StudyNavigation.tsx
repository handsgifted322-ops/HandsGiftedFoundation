import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
type Choice={title:string;href:string;label?:string;id?:string};
type Props={eyebrow:string;title:string;question:string;choices:Choice[];breadcrumb?:{title:string;href:string};secondary?:Choice[];children?:React.ReactNode};
export function StudyNavigation({eyebrow,title,question,choices,breadcrumb,secondary=[],children}:Props){
 return <main className="hg-clean-home hg-study-selector"><SiteHeader/><div className="hg-selector-shell">
 <header className="hg-selector-head">{breadcrumb&&<a className="hg-selector-back" href={breadcrumb.href}>← {breadcrumb.title}</a>}<span className="hg-selector-eyebrow">{eyebrow}</span><h1>{title}</h1><h2>{question}</h2></header>
 <nav id="lesson" aria-label={question}><ul className="hg-selector-grid">{choices.map(choice=><li key={choice.href} id={choice.id}><a className="hg-selector-pill" href={choice.href}><span>{choice.title}{choice.label&&<small>{choice.label}</small>}</span><span className="hg-selector-arrow" aria-hidden="true">→</span></a></li>)}</ul></nav>
 {secondary.length>0&&<nav className="hg-selector-secondary" aria-label="More study options">{secondary.map(choice=><a className="hg-selector-pill hg-selector-secondary-pill" key={choice.href} href={choice.href}><span>{choice.title}{choice.label&&<small>{choice.label}</small>}</span><span aria-hidden="true">→</span></a>)}</nav>}
 {children}</div><SiteFooter/></main>;
}
