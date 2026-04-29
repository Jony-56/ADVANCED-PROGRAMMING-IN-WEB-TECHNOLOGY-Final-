import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function AddStudent() {
  const { students, setStudents } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [cgpa, setCgpa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !dept || !cgpa) {
      alert("All fields required");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      dept,
      cgpa
    };

    setStudents([...students, newStudent]);

    setName("");
    setDept("");
    setCgpa("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={dept} onChange={(e) => setDept(e.target.value)} placeholder="Dept" />
      <input value={cgpa} onChange={(e) => setCgpa(e.target.value)} placeholder="CGPA" />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddStudent;