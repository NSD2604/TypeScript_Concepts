import React, { useState } from 'react';
import './style.css'

const App = () => {
  type studentDetails={
    id:number,
    name:string,
    Marks:number,
    Result:string,
    description:string
  }
  const [name,setName]=useState<string>("");
  const [description,setDescription]=useState<string>("");
  const [result,setResult]=useState<string>("");
  const [marks,setMarks]=useState<number>(0)
const [goals,setGoals]=useState<studentDetails[]>([])

  function handleAdd(e: React.FormEvent){
 e.preventDefault();
setGoals((prevState)=>{
  const Details:studentDetails ={
    id:goals.length+1,
    name:name,
    Marks:marks,
    Result:result,
    description:description
  }
    alert(JSON.stringify(Details, null, 2));
  return [...prevState,Details]
})
  }
  function handleDelete(index:number){ 
    const Details:studentDetails[]=goals.filter((item,i)=>i!==index)
   setGoals(Details)
  }
  return (
<>
<form onSubmit={handleAdd}>
  <div className='formcontainer'>
    <div className='formList'>
 <h3>Name:</h3>
    <input className='inputtxt' type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
    </div>
       <div className='formList'>
 <h3>Marks:</h3>
    <input className='inputtxt' type="text" value={marks} onChange={(e)=>setMarks(Number(e.target.value))}/>
    </div>
      <div className='formList'>
 <h3>Result:</h3>
    <input className='inputtxt' type="text" value={result} onChange={(e)=>setResult(e.target.value)}/>
    </div>
      <div className='formList'>
 <h3>Description :</h3>
    <input className='inputtxt' type="text" value={description} onChange={(e)=>setDescription(e.target.value)}/>
    </div>
   <button type='submit'>Add</button>
   <br/>
   <br/>
  </div>
</form>
<div className='listContainer'>
{goals.map((item,index)=>{
  return(
   <div key={index} className='detailsContainer'>
    <h5>Name:{item.name}</h5>
    <h5>Marks:{item.Marks}</h5>
    <h5>Result:{item.Result}</h5>
    <h5>Description:{item.description}</h5>
    <button onClick={()=>handleDelete(index)}>Delete</button>
    </div>
  )
})}
</div>
</>
  )
}

export default App
