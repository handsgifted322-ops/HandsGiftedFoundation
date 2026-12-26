export const checklistNames = [
  ["morning","Children’s Morning Routine — prayer, hygiene and readiness"],
  ["bedtime","Children’s Bedtime Routine — Homeboard template"],
] as const;
export const sharedNames = [ ["daily","Daily Household Checklist — Homeboard template"], ["prep","Friday Sabbath Prep — Homeboard template"] ] as const;
export const prefix = "Homeboard checklist:";
export function localDay(){return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}
export function validDay(s:string){return /^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s));}
export function readSteps(input:unknown):string[] {
 if(!Array.isArray(input))return [];
 return input.flatMap(x=>typeof x==="string"?[x]:x&&typeof x==="object"&&"instruction" in x&&typeof x.instruction==="string"?[x.instruction]:[]).filter(x=>x.trim().length>0).slice(0,40);
}
