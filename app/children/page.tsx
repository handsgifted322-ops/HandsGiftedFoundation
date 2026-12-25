import { StudyNavigation } from "../../components/StudyNavigation";
import { audiences, studyHref } from "../../lib/audienceStudies";
import { studyUnits } from "../../lib/studyUnits";
export default function Page(){const group=audiences["children"];return <StudyNavigation eyebrow={"Hands Gifted • "+group.label} title="Choose a starting point" question="What would you like to learn today?" breadcrumb={{title:"Home",href:"/"}} choices={group.topics.map(([slug,title])=>({title,href:studyHref("children",slug),label:(studyUnits["children/"+slug]?.length??0)+" lessons"}))}/>;}
