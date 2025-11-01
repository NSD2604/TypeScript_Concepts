import { type PropsWithChildren } from "react";

type studenType=PropsWithChildren<{name:string,classN:string,Marks:number,Result:string}>

const Students = ({name,classN,Marks,Result,children}:studenType) => {
    
  return (
    <div>
        {children}
      <h1>Name:{name}</h1><br/>
      <h1>Class:{classN}</h1><br/>
      <h1>Marks:{Marks}</h1><br/>
        <h1>Result:{Result}</h1><br/>
          
    </div>
  )
}

export default Students
