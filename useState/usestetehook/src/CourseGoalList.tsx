
import './style.css'

type gresult={
   goals:{
title:string,
    description:string,
    id:number
   } []
}
const CourseGoalList = ({goals}:gresult) => {
  return (
        <div className='pcontainer'>
      
      {goals.map((item,index)=>{
        return(
          <div className="ccontainer" key={index}>
            <h2>{item.title}</h2>
            <h2>{item.description}</h2>
          </div>
        )
      })}
    </div>
  )
}

export default CourseGoalList
