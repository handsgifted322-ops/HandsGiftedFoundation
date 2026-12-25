import { StudyNavigation } from "../../components/StudyNavigation";
import { audiences, studyHref } from "../../lib/audienceStudies";
import { studyUnits } from "../../lib/studyUnits";
export default function Page(){const group=audiences["women"];return <StudyNavigation eyebrow={"Hands Gifted • "+group.label} title="Choose a starting point" question="What would you like to work on today?" breadcrumb={{title:"Home",href:"/"}} choices={group.topics.map(([slug,title])=>({title,href:studyHref("women",slug),label:(studyUnits["women/"+slug]?.length??0)+" lessons",id:slug==='start-where'?'start':slug==='develop-gifts'?'develop':undefined}))}/>;}
