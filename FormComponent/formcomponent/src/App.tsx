
import { useRef } from 'react'
import Form from './Form'
import Input from './Input'
import { type FormHandle } from './Form'
const App = () => {
  const customForm = useRef<FormHandle>(null)
  function handleSave(data: unknown) {
    const extractedData = data as {
      name: string; address: string
    }
    console.log(extractedData)
    customForm.current?.clear()
  }
  return (

    <Form onSave={handleSave}>
      <Input as='label' htmlFor='Name'>Enter Name</Input>
      <Input as='input' id='Name' name='Name' type='text' placeholder='Enter Name'></Input>
      <Input as='label' htmlFor='Address'>Enter Address</Input>
      <Input as='input' type='text' id='Address' name='Address' placeholder='Enter Address'></Input>
      <button>On Submit</button>

    </Form>

  )
}

export default App
