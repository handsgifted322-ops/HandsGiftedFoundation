"use client";
import { useState } from "react";
import type { StudyQuizQuestion } from "../lib/bibleStudies";

export function PrintStudy(){return <button type="button" className="hg-home-secondary hg-study-print" onClick={()=>window.print()}>Print / save as PDF</button>;}
export function StudyQuiz({questions}:{questions:StudyQuizQuestion[]}){
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [submitted,setSubmitted]=useState(false);
 const completed=questions.every((_,index)=>answers[index]!==undefined);
 const score=questions.filter((q,index)=>answers[index]===q[2]).length;
 return <section className="hg-study-part hg-study-quiz" aria-labelledby="study-quiz-title">
  <h2 id="study-quiz-title">Review quiz</h2>
  <p>Choose one answer per question, then check your understanding. Answers are not saved or sent anywhere.</p>
  <form onSubmit={event=>{event.preventDefault();if(completed)setSubmitted(true);}}>
   {questions.map(([question,choices,correct,explanation],index)=><fieldset className="hg-study-question" key={question}>
    <legend>{index+1}. {question}</legend>
    {choices.map((choice,choiceIndex)=><label key={choice} className="hg-study-choice">
     <input type="radio" name={"study-question-"+index} value={choiceIndex} checked={answers[index]===choiceIndex} onChange={()=>{setAnswers(previous=>({...previous,[index]:choiceIndex}));setSubmitted(false);}}/><span>{choice}</span>
    </label>)}
    {submitted&&<p className={"hg-study-feedback "+(answers[index]===correct?"hg-study-correct":"hg-study-incorrect")}>{answers[index]===correct?"Correct!":"Review: "+choices[correct]+"."} {explanation}</p>}
   </fieldset>)}
   <div className="hg-study-quiz-actions"><button className="hg-home-primary" type="submit" disabled={!completed}>Check answers</button><button className="hg-home-secondary" type="button" onClick={()=>{setAnswers({});setSubmitted(false);}}>Try again</button></div>
   <div role="status" aria-live="polite">{submitted?<p className="hg-study-score">You answered {score} of {questions.length} correctly. {score===questions.length?"Well done!":"Review the explanations and try again."}</p>:<p className="hg-study-muted">{Object.keys(answers).length} of {questions.length} answered</p>}</div>
  </form>
 </section>;
}
