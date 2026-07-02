import { readFile, writeFile } from 'node:fs/promises';
import express from 'express';

const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/api/courses', async (req, res) => {
  try {
    const courses = await loadCourses();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/courses/:id', (req, res) => {
  res.send('API/id');
});

app.post('/api/courses', async (req, res) => {
  try {
    const courses = await loadCourses();
    const newCourse = {
      id: getNextId(courses),
      name: req.body.name,
      description: req.body.description,
      target_date: req.body.target_date,
      status: 'Not Started',
      created_at: new Date().toISOString(),
    };
    courses.push(newCourse);
    await saveCourses(courses);
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/courses/:id', (req, res) => {
  res.send('Update a course');
});

app.delete('/api/courses/:id', (req, res) => {
  res.send('Deleting a course');
});

// Optionals
app.get('/api/courses/stats', (req, res) => {
  res.send('Stats');
});

async function loadCourses() {
  const data = await readFile('courses.json', 'utf8');
  return JSON.parse(data);
}

async function saveCourses(courses) {
  const newData = await writeFile(
    'courses.json',
    JSON.stringify(courses, null, 2),
  );
}

function getNextId(courses) {
  return Math.max(0, ...courses.map(c => c.id)) + 1;
}

app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`));
