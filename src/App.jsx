import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [editIndex, setEditIndex] = useState(null); // track which student we are editing

  // CREATE or UPDATE
  const saveStudent = () => {
    const studentData = {
      firstName,
      lastName,
      age,
      phoneNumber,
    };

    if (editIndex !== null) {
      // Update existing student
      const updatedStudents = [...students];
      updatedStudents[editIndex] = studentData;
      setStudents(updatedStudents);
      setEditIndex(null);
    } else {
      // Add new student
      setStudents([...students, studentData]);
    }

    clearFields();
  };

  // CLEAR input fields
  const clearFields = () => {
    setFirstName("");
    setLastName("");
    setAge("");
    setPhoneNumber("");
    setEditIndex(null);
  };

  // DELETE student
  const deleteStudent = (index) => {
    const updatedStudents = students.filter((_, i) => i !== index);
    setStudents(updatedStudents);
    if (editIndex === index) clearFields();
  };

  // EDIT student
  const editStudent = (index) => {
    const student = students[index];
    setFirstName(student.firstName);
    setLastName(student.lastName);
    setAge(student.age);
    setPhoneNumber(student.phoneNumber);
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Listahan sa Bff ni Janna</h1>

      <input
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />

      <input
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        placeholder="Phone Number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />

      <br />
      <br />

      <button onClick={saveStudent}>{editIndex !== null ? "Update" : "Add Student"}</button>
      <button onClick={clearFields}>Clear</button>

      <hr />

      <h2>The Following BFF's are:</h2>

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student.lastName}, {student.firstName} | Age: {student.age} | Phone: {student.phoneNumber}{" "}
            <button onClick={() => editStudent(index)}>Edit</button>
            <button onClick={() => deleteStudent(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;