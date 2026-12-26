import type {ReactNode} from "react";
import styles from "./disclosure.module.css";

/** Native, keyboard-accessible expandable panel. A matching name makes panels
 * mutually exclusive, while nested names stay independent. */
export function Disclosure({title,children,meta,icon,id,name,open=false,printExpand=true,className}:{title:ReactNode;children:ReactNode;meta?:ReactNode;icon?:ReactNode;id?:string;name?:string;open?:boolean;printExpand?:boolean;className?:string}){
 return <details id={id} name={name} open={open||undefined} className={styles.panel+(className?" "+className:"")} data-print-expand={printExpand?"true":undefined}>
  <summary className={styles.summary}>{icon?<span className={styles.icon} aria-hidden="true">{icon}</span>:null}<span className={styles.summaryTitle}>{title}</span>{meta?<span className={styles.meta}>{meta}</span>:null}<span className={styles.chevron} aria-hidden="true">⌄</span></summary>
  <div className={styles.content}>{children}</div>
 </details>
}
