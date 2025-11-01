import React, {type ReactNode } from "react"


type studenttypes={
  name:string,classN:string,Marks:number,Result:string,children:ReactNode
}
const Students = ({name,classN,Marks,Result,children}:studenttypes) => {
   
  return (
    <div>
      {children}
      <h4>Name:{name}</h4><br/>
      <h4>Class:{classN}</h4><br/>
      <h4>Marks:{Marks}</h4><br/>
       <h4>Result:{Result}</h4><br/>


          
    </div>
  )
}

export default Students
