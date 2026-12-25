import { StudyNavigation } from "../../components/StudyNavigation";
import { audiences, studyHref } from "../../lib/audienceStudies";
import { studyUnits } from "../../lib/studyUnits";
export default function Page(){const group=audiences["family-home"];return <StudyNavigation eyebrow={"Hands Gifted • "+group.label} title="Choose a starting point" question="What does your household need?" breadcrumb={{title:"Home",href:"/"}} choices={group.topics.map(([slug,title])=>({title,href:studyHref("family-home",slug),label:(studyUnits["family-home/"+slug]?.length??0)+" lessons"}))}/>;}
