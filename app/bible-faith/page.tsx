import { StudyNavigation } from "../../components/StudyNavigation";
import { studyAreas } from "../../lib/bibleStudies";
import { getStudyFocuses } from "../../lib/bibleStudyFocuses";
export default function Page(){return <StudyNavigation eyebrow="Hands Gifted • Bible & Faith" title="Choose a study area" question="What would you like to study?" breadcrumb={{title:"Home",href:"/"}} choices={studyAreas.map(area=>({title:area.title,href:"/bible-faith/"+area.slug,label:area.action+" · "+getStudyFocuses(area.slug).length+" focuses"}))}/>;}
