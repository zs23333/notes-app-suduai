import express from 'express';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(process.env.DB_PATH || 'notes.db');
db.exec(`CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);

const app = express();
app.use(express.json());
app.use(express.static('public'));

const find = (id) => db.prepare('SELECT * FROM notes WHERE id = ?').get(id);

// Checks input before create and update
function validate(req, res, next) {
  const { title, content = '' } = req.body ?? {};
  if (typeof title !== 'string' || !title.trim() || typeof content !== 'string') {
    return res.status(400).json({ error: 'Title is required.' });
  }
  req.note = { title: title.trim(), content };
  next();
}

app.get('/api/notes', (req, res) => {
  res.json(db.prepare('SELECT * FROM notes ORDER BY updated_at DESC, id DESC').all());
});

app.post('/api/notes', validate, (req, res) => {
  const { title, content } = req.note;
  const result = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)').run(title, content);
  res.status(201).json(find(result.lastInsertRowid));
});

app.put('/api/notes/:id', validate, (req, res) => {
  const { title, content } = req.note;
  const result = db.prepare(
    'UPDATE notes SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  ).run(title, content, req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Note not found.' });
  res.json(find(req.params.id));
});

app.delete('/api/notes/:id', (req, res) => {
  const result = db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Note not found.' });
  res.status(204).end();
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Running on http://localhost:${port}`));
