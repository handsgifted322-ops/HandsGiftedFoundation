import Link from "next/link";
import kitchen from "../kitchen/kitchen.module.css";
export function AreaTools({links,label="Related tools"}:{links:readonly (readonly [string,string])[];label?:string}){
 return <nav className={kitchen.tools} aria-label={label}>{links.map(([title,href])=><Link key={href} href={href}>{title}</Link>)}</nav>
}
