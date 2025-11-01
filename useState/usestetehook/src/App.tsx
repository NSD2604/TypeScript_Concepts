import  { useState } from 'react'
import "./style.css"
import CourseGoalList from './CourseGoalList'
 type courseGoal={
    id:number,
    title:string,
    description:string
  }
const App = () => {

 
  const  [goal,setGoal]=useState<courseGoal[]>([]);
function handleSubmit(){
setGoal((prevGoals)=>{
  const newGoal:courseGoal={
    id:goal.length+1,
    title:"Learn React with TS",
    description:"Learn React in Depth"
  }
  return [...prevGoals,newGoal]
})

}

  return (
  <>
    <button className='btn' onClick={handleSubmit}>Submit</button>
      <br/>
<CourseGoalList goals={goal}/>
  </>
  )
}

export default App
