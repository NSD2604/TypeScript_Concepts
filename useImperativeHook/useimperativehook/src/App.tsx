import React, { useRef } from "react";
import CustomInput, { type InputRef } from "./CustomInput";

const App = () => {
  // Ref typed with our custom interface
  const inputRef = useRef<InputRef>(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleClear = () => {
    inputRef.current?.clear();
  };

  const handleShowValue = () => {
    alert("Current Value: " + inputRef.current?.getValue());
  };

  return (
    <div style={{ padding: "1rem" }}>
      <CustomInput placeholder="Type something..." ref={inputRef} />

      <div style={{ marginTop: "1rem" }}>
        <button onClick={handleFocus}>Focus Input</button>
        <button onClick={handleClear}>Clear Input</button>
        <button onClick={handleShowValue}>Show Value</button>
      </div>
    </div>
  );
};

export default App;
