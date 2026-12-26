import Link from "next/link";
import styles from "./disclosure.module.css";
export function AreaTools({links,label="Related tools"}:{links:readonly (readonly [string,string])[];label?:string}){
 return <nav className={styles.toolGrid} aria-label={label}>{links.map(([title,href])=><Link key={href} href={href}>{title}</Link>)}</nav>
}
