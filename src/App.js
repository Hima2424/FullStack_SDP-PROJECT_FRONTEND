import React, { useState } from "react";

function App() {

  const [courseName, setCourseName] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [teacherId, setTeacherId] = useState("");

  const submitFeedback = async () => {
    const data = {
      courseName,
      rating,
      comments,
      studentId: 1,
      teacherId
    };

    const response = await fetch("http://localhost:8080/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.text();
    alert(result);
  };

  return (
    <div>
      <h2>Feedback Form</h2>

      <input placeholder="Course"
        onChange={(e) => setCourseName(e.target.value)} />

      <input placeholder="Rating"
        onChange={(e) => setRating(e.target.value)} />

      <input placeholder="Comments"
        onChange={(e) => setComments(e.target.value)} />

      <input placeholder="Teacher ID"
        onChange={(e) => setTeacherId(e.target.value)} />

      {/* 👉 BUTTON HERE */}
      <button onClick={submitFeedback}>Submit</button>

    </div>
  );
}

export default App;