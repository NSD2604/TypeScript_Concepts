// import { useRef } from "react";
import Input from "./Components/Input";

import Form from "./Components/Form";
import Button from "./Components/Button";

// import Button from "./Components/Button";
// import Container from "./Components/Container";

function App() {
  // const InputE = useRef<HTMLInputElement>(null)
  function handleSave(data: unknown) {
    const extractedData = data as { name: string, age: string };
    console.log(extractedData)


  }
  return (

    // <main>
    //   <Form>
    <Form onSave={handleSave}>
      <Input type="text" label="Name" id="name" />
      <Input type="number" label="Age" id="number" />
      <Button >Save</Button>
    </Form>
    // {/* <Button >Save</Button> */}
    //   </Form>
    // </main>
    // <>
    //   <Input id="name" label="Your name" type="text" ref=
    //     {InputE} />
    //   <Input id="age" label="Your age" type="number" />
    // </>


    // <>
    //   <p>
    //     <Button >A Button</Button>
    //   </p>
    //   <p>
    //     <Button href="https://google.com">A Link</Button>
    //   </p>
    // </>

    // <>
    //   <Container as='button' >Click me </Container>
    // </>
  );
}

export default App;
