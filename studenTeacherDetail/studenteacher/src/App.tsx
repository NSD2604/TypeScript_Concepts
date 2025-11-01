import React, { useState } from "react";
import DetailsData from "./DetailsData";

type Role = "Teacher" | "Student";

export type TeacherDetails = {
  id: number;
  role: "Teacher";
  name: string;
  address: string;
  onDeleteGoal?: (id: number, role: string) => void
};

export type StudentDetails = {
  id: number;
  role: "Student";
  name: string;
  address: string;
  marks: string;
  onDeleteGoal?: (id: number, role: string) => void
};

const App = () => {
  const [role, setRole] = useState<Role | "">("");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    marks: "",
  });

  const [teachers, setTeachers] = useState<TeacherDetails[]>([]);
  const [students, setStudents] = useState<StudentDetails[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (role === "Teacher") {
      const newTeacher: TeacherDetails = {
        id: teachers.length + 1,
        role: "Teacher",
        name: formData.name,
        address: formData.address,
      };
      setTeachers([...teachers, newTeacher]);
    } else if (role === "Student") {
      const newStudent: StudentDetails = {
        id: students.length + 1,
        role: "Student",
        name: formData.name,
        address: formData.address,
        marks: formData.marks,
      };
      setStudents([...students, newStudent]);
    }

    // ✅ reset form after submit
    setFormData({ name: "", address: "", marks: "" });
    setRole("");
  }
  function handledelete(id: number, role: string) {
    if (role === 'Student') {
      const result = students.filter((item) => item.id !== id);
      setStudents(result)
    } else {
      const result = teachers.filter((item) => item.id !== id);
      setTeachers(result)
    }

  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="role">Select Type</label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value as Role | "")}
        >
          <option value="">Select</option>
          <option value="Teacher">Teacher</option>
          <option value="Student">Student</option>
        </select>

        {role && (
          <>
            {role === "Teacher" ? (
              <div>
                <label htmlFor="name">Teacher Name:</label>
                <input
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <br />
                <label htmlFor="address">Teacher Address:</label>
                <input
                  id="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            ) : (
              <div>
                <label htmlFor="name">Student Name:</label>
                <input
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <br />
                <label htmlFor="address">Student Address:</label>
                <input
                  id="address"
                  value={formData.address}
                  onChange={handleChange}
                />
                <br />
                <label htmlFor="marks">Student Marks:</label>
                <input
                  id="marks"
                  value={formData.marks}
                  onChange={handleChange}
                />
              </div>
            )}
          </>
        )}

        {role && (
          <button>{role === "Student" ? "Add Student" : "Add Teacher"}</button>
        )}
      </form>

      {/* ✅ Display saved teachers */}

      <ul>
        {teachers.map((t, index) => (

          <DetailsData key={index} name={t.name} address={t.address} role={t.role} id={t.id} onDeleteGoal={handledelete}><h2>Teacher</h2></DetailsData>


        ))}
      </ul>

      {/* ✅ Display saved students */}

      <ul>
        {students.map((s, index) => (
          <DetailsData key={index} name={s.name} marks={s.marks} address={s.address} role={s.role} id={s.id} onDeleteGoal={handledelete}><h2>Students</h2></DetailsData>
        ))}
      </ul>
    </div>
  );
};

export default App;
