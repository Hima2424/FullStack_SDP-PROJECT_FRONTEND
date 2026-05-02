import React, { useState } from 'react';
import axios from 'axios';

const FeedbackForm = () => {
  const [course_name, setCourseName] = useState('');
  const [instructor, setInstructor] = useState('');
  const [rating, setRating] = useState('');
  const [comments, setComments] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/feedback', {
        course_name,
        instructor,
        rating,
        comments
      });
      console.log(res.data);
      alert('Feedback saved!');
      setCourseName('');
      setInstructor('');
      setRating('');
      setComments('');
    } catch (err) {
      console.error(err);
      alert('Error saving feedback');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
      <h2>Submit Course Feedback</h2>

      <input
        type="text"
        value={course_name}
        onChange={e => setCourseName(e.target.value)}
        placeholder="Course Name"
        required
        style={{ width: '100%', margin: '5px 0', padding: '8px' }}
      />

      <input
        type="text"
        value={instructor}
        onChange={e => setInstructor(e.target.value)}
        placeholder="Instructor"
        required
        style={{ width: '100%', margin: '5px 0', padding: '8px' }}
      />

      <input
        type="number"
        value={rating}
        onChange={e => setRating(e.target.value)}
        placeholder="Rating (1-5)"
        min="1"
        max="5"
        required
        style={{ width: '100%', margin: '5px 0', padding: '8px' }}
      />

      <textarea
        value={comments}
        onChange={e => setComments(e.target.value)}
        placeholder="Comments"
        required
        style={{ width: '100%', margin: '5px 0', padding: '8px' }}
      />

      <button type="submit" style={{ padding: '10px 20px', marginTop: '10px' }}>
        Submit Feedback
      </button>
    </form>
  );
};

export default FeedbackForm;