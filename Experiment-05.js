
const express = require('express');
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: 'Rahul', age: 21 },
  { id: 2, name: 'Aman', age: 22 }
];

// GET - Display all students
app.get('/students', (req, res) => {
  res.json(students);
});

// POST - Add a student
app.post('/students', (req, res) => {
  students.push(req.body);
  res.send('Student added successfully');
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (student) {
    Object.assign(student, req.body);
    res.send('Student updated successfully');
  } else {
    res.status(404).send('Student not found');
  }
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  students = students.filter(s => s.id !== id);
  res.send('Student deleted successfully');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
