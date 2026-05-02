import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Uvh@10824',
  database: 'feedbackdb'
});

db.connect(err => {
  if (err) console.log('MySQL connection error:', err);
  else console.log('MySQL connected!');
});

app.post('/feedback', (req, res) => {
  console.log('Received body:', req.body);
  const { course_name, instructor, rating, comments } = req.body;

  if (!course_name || !instructor || !rating || !comments) {
    return res.status(400).send('Missing fields');
  }

  const sql = 'INSERT INTO feedback (course_name, instructor, rating, comments) VALUES (?, ?, ?, ?)';
  db.query(sql, [course_name, instructor, rating, comments], (err, result) => {
    if (err) {
      console.log('SQL Error:', err);
      return res.status(500).send('Error saving feedback');
    }
    console.log('Inserted ID:', result.insertId);
    res.send('Feedback saved!');
  });
});

// Add this after your existing app.post('/feedback', ...) block
app.get('/feedback', (req, res) => {
  const sql = 'SELECT id, course_name, instructor, rating, comments FROM feedback';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send('Error fetching feedback');
    res.json(results);
  });
});

app.listen(8080, () => console.log('Backend running on http://localhost:8080'));