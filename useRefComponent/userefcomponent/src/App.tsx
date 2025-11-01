import React, { useRef } from "react";
import CustomInput, { type InputRef } from "./CustomInput";

const App = () => {
  // Ref typed with our exposed methods
  const inputRef = useRef<InputRef>(null);

  return (
    <div style={{ padding: "1rem" }}>
      <CustomInput placeholder="Type something..." ref={inputRef} />

      <button onClick={() => inputRef.current?.focus()}>Focus</button>
      <button onClick={() => inputRef.current?.clear()}>Clear</button>
    </div>
  );
};

export default App;
