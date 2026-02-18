import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const API_URL = "http://localhost:8082/students";

  // Fetch all students
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get(API_URL)
      .then(response => {
        setStudents(response.data);
      })
      .catch(error => {
        console.error("Error fetching students:", error);
      });
  };

  // Save new student
  const saveStudent = () => {

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    const studentData = {
      name: name,
      email: email
    };

    axios.post(API_URL, studentData)
      .then(response => {
        alert("Student Saved Successfully!");
        fetchStudents();  // refresh table
        setName("");
        setEmail("");
      })
      .catch(error => {
        console.error("Error saving student:", error);
      });
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Add Student</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <button onClick={saveStudent}>Save</button>

      <hr />

      <h2>Student List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
