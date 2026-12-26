"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";

/** Deep links reveal closed ancestors; print expands printable sections but
 * never opens edit-only panels. Restore the user's accordion state afterward. */
export function DisclosureEffects(){
 const pathname=usePathname();
 useEffect(()=>{
  let saved:{node:HTMLDetailsElement;open:boolean;name:string|null}[]=[];
  function reveal(){
   if(!window.location.hash)return;
   let id:string;try{id=decodeURIComponent(window.location.hash.slice(1))}catch{return}
   const target=document.getElementById(id);if(!target)return;
   const ancestors:HTMLDetailsElement[]=[];
   let el:HTMLElement|null=target;while(el){if(el instanceof HTMLDetailsElement)ancestors.push(el);el=el.parentElement}
   for(const detail of ancestors.reverse())detail.open=true;
   requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
  }
  function beforePrint(){
   if(saved.length)return;
   saved=Array.from(document.querySelectorAll<HTMLDetailsElement>("details[data-print-expand=true]")).map(node=>({node,open:node.open,name:node.getAttribute("name")}));
   for(const {node} of saved)node.removeAttribute("name");
   for(const {node} of saved)node.open=true;
  }
  function afterPrint(){
   for(const {node,open} of saved)node.open=open;
   for(const {node,name} of saved)if(name)node.setAttribute("name",name);
   saved=[];
  }
  reveal();window.addEventListener("hashchange",reveal);window.addEventListener("beforeprint",beforePrint);window.addEventListener("afterprint",afterPrint);
  return()=>{window.removeEventListener("hashchange",reveal);window.removeEventListener("beforeprint",beforePrint);window.removeEventListener("afterprint",afterPrint)};
 },[pathname]);
 return null;
}
