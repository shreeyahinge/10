import React, { useState } from "react";
import "./App.css";

function App() {
  const [course, setCourse] = useState({
    studentName: "",
    rollNo: "",
    courseName: "",
    courseCode: "",
    duration: "",
  });

  const [courses, setCourses] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const addOrUpdateCourse = () => {
    if (
      course.studentName === "" ||
      course.rollNo === "" ||
      course.courseName === "" ||
      course.courseCode === "" ||
      course.duration === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex === null) {
      setCourses([...courses, course]);
      alert("Course Registered Successfully");
    } else {
      const updatedCourses = [...courses];
      updatedCourses[editIndex] = course;
      setCourses(updatedCourses);
      setEditIndex(null);
      alert("Course Updated Successfully");
    }

    setCourse({
      studentName: "",
      rollNo: "",
      courseName: "",
      courseCode: "",
      duration: "",
    });
  };

  const editCourse = (index) => {
    setCourse(courses[index]);
    setEditIndex(index);
  };

  return (
    <div className="app">
      <h1>Student Course Registration System</h1>

      <div className="form-box">
        <input
          type="text"
          name="studentName"
          placeholder="Enter Student Name"
          value={course.studentName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="rollNo"
          placeholder="Enter Roll Number"
          value={course.rollNo}
          onChange={handleChange}
        />

        <input
          type="text"
          name="courseName"
          placeholder="Enter Course Name"
          value={course.courseName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="courseCode"
          placeholder="Enter Course Code"
          value={course.courseCode}
          onChange={handleChange}
        />

        <input
          type="text"
          name="duration"
          placeholder="Enter Course Duration"
          value={course.duration}
          onChange={handleChange}
        />

        <button onClick={addOrUpdateCourse}>
          {editIndex === null ? "Add Course" : "Update Course"}
        </button>
      </div>

      <h2>Registered Courses</h2>

      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Roll No</th>
            <th>Course Name</th>
            <th>Course Code</th>
            <th>Duration</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((item, index) => (
            <tr key={index}>
              <td>{item.studentName}</td>
              <td>{item.rollNo}</td>
              <td>{item.courseName}</td>
              <td>{item.courseCode}</td>
              <td>{item.duration}</td>
              <td>
                <button onClick={() => editCourse(index)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;