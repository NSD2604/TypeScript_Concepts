

const Student = (props:{name:string,classN:string,Marks:number,Result:string,}) => {
    const {name,classN,Marks,Result}=props;
  return (
    <div>
      <h1>Name:{name}</h1><br/>
      <h1>Class:{classN}</h1><br/>
      <h1>Marks:{Marks}</h1><br/>
        <h1>Result:{Result}</h1><br/>
          
    </div>
  )
}

export default Student
