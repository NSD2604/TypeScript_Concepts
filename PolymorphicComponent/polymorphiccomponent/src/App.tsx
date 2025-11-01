import React from "react";
import Genericcomp from "./Genericcomp";

const App = () => {
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {/* Anchor tag */}
      <Genericcomp as="a" href="https://www.google.com" target="_blank">
        Go to Google
      </Genericcomp>

      {/* Button */}
      <Genericcomp as="button" type="submit">
        Submit Button
      </Genericcomp>

      {/* Input */}
      <Genericcomp
        as="input"
        type="text"
        id="username"
        placeholder="Enter name"
        defaultValue=""

      />

      {/* Label for input */}
      <Genericcomp as="label" htmlFor="username">
        Username:
      </Genericcomp>

      {/* Select dropdown */}
      <Genericcomp as="select" name="gender" id="gender">
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </Genericcomp>

      {/* Radio buttons */}
      <div>
        <Genericcomp
          as="input"
          type="radio"
          id="male"
          name="genderRadio"
          value="male"

        />
        <Genericcomp as="label" htmlFor="male">
          Male
        </Genericcomp>

        <Genericcomp
          as="input"
          type="radio"
          id="female"
          name="genderRadio"
          value="female"
        />
        <Genericcomp as="label" htmlFor="female">
          Female
        </Genericcomp>
      </div>
    </div>
  );
};

export default App;
