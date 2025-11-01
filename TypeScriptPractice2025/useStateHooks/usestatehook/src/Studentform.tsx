
import { useState } from "react";

export default function Studentform() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle input changes dynamically
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,      // keep old values
      [name]: value,    // update changed field
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={(e)=>handleSubmit(e)}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
         onChange={(e)=>handleChange(e)}
      />
      <br />
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={(e)=>handleChange(e)}
      />
      <br />
      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={(e)=>handleChange(e)}
      />
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}
