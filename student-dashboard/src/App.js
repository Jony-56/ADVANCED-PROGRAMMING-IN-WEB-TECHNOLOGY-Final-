import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import AddStudent from "./components/AddStudent";
import { StudentContext } from "./context/StudentContext";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Jony", dept: "CSE", cgpa: 3.45 },
    { id: 2, name: "Rahim", dept: "EEE", cgpa: 3.20 }
  ]);

  useEffect(() => {
    console.log("Student list updated:", students);
  }, [students]);

  return (
    <StudentContext.Provider value={{ students, setStudents }}>
      <div>
        <Navbar />

       
        <AddStudent />

        {students.map((s) => (
          <StudentCard
            key={s.id}
            name={s.name}
            dept={s.dept}
            cgpa={s.cgpa}
          />
        ))}
      </div>
    </StudentContext.Provider>
  );
}

export default App;