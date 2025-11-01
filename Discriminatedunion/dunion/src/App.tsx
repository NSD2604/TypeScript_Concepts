import { useRef, useState, type FormEvent } from 'react'
import './App.css'
import Input from './Input'



type studentdat = {
  id: number,
  name: string,
  classN: string,
  address: string,
  marks: number
}
const App = () => {
  const name = useRef<HTMLInputElement>(null);
  const classN = useRef<HTMLInputElement>(null);
  const address = useRef<HTMLInputElement>(null);
  const marks = useRef<HTMLInputElement>(null)

  const [data, setData] = useState<studentdat[]>([])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cuurentname = name.current!.value;
    const cuurentclass = classN.current!.value;
    const cuurentaddress = address.current!.value;
    const cuurentmarks = marks.current!.value;

    const resul: studentdat = {
      id: data.length + 1,
      name: cuurentname,
      classN: cuurentclass,
      address: cuurentaddress,
      marks: Number(cuurentmarks)
    }
    setData([...data, resul])
    e.currentTarget.reset()
  }
  function handldelete(id: number) {
    const resultdata = data.filter((item) => item.id !== id)
    setData(resultdata)
  }
  return (
    <>
      <div className='formdata'>
        <form onSubmit={handleSubmit}>
          <label htmlFor='name'>Name:</label>
          <input id='name' ref={name}></input><br />
          <label htmlFor='classN'>Class:</label>
          <input id='classN' ref={classN}></input><br />
          <label htmlFor='address'>Address:</label>
          <input id='address' ref={address}></input><br />
          <label htmlFor='marks'>Marks:</label>
          <input id='marks' ref={marks}></input><br />
          <button >Add Student</button>

        </form>
        {data.length === 0 ? <Input sty="inputcontaineremply"><p>Currently we donot have any data</p></Input>
          : <Input sty='inputcontainergood'><p>Thank you for adding details</p></Input>

        }
      </div>

      <div>
        {data.map((item, index) => (
          <div key={index} className='formcontainer'>
            <h3>Name:{item.name}</h3>
            <h3>Class:{item.classN}</h3>
            <h3>Address:{item.address}</h3>
            <h3>Marks:{item.marks}</h3>
            <button onClick={() => handldelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
