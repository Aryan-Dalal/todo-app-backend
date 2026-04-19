const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all todos
router.get('/', (req, res) => {
  console.log('GET /api/todos called');

  db.query(
    'SELECT * FROM todos ORDER BY created_at DESC',
    (err, result) => {
      if (err) {
        console.log('GET ERROR:', err);
        return res.status(500).json(err);
      }

      console.log('Todos fetched:', result);
      res.json(result);
    }
  );
});

// ADD todo
router.post('/', (req, res) => {
  console.log('POST /api/todos called');
  console.log('Received Body:', req.body);

  let { title, description, priority, category, due_date } = req.body;

  // Convert empty date to null
  if (due_date === '') {
    due_date = null;
  }

  const sql = `
    INSERT INTO todos (title, description, priority, category, due_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [title, description, priority, category, due_date],
    (err, result) => {
      if (err) {
        console.log('INSERT ERROR:', err);

        return res.status(500).json({
          message: 'Insert failed',
          error: err
        });
      }

      console.log('Todo inserted successfully');

      res.json({
        message: 'Todo Added Successfully',
        id: result.insertId
      });
    }
  );
});

// UPDATE todo
router.put('/:id', (req, res) => {
  console.log('PUT /api/todos called');

  let {
    title,
    description,
    priority,
    category,
    due_date,
    completed
  } = req.body;

  // Convert empty date to null
  if (due_date === '') {
    due_date = null;
  }

  const sql = `
    UPDATE todos
    SET title=?, description=?, priority=?, category=?, due_date=?, completed=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      title,
      description,
      priority,
      category,
      due_date,
      completed,
      req.params.id
    ],
    (err, result) => {
      if (err) {
        console.log('UPDATE ERROR:', err);
        return res.status(500).json(err);
      }

      console.log('Todo updated successfully');

      res.json({
        message: 'Todo Updated'
      });
    }
  );
});

// DELETE todo
router.delete('/:id', (req, res) => {
  console.log('DELETE /api/todos called');

  db.query(
    'DELETE FROM todos WHERE id=?',
    [req.params.id],
    (err, result) => {
      if (err) {
        console.log('DELETE ERROR:', err);
        return res.status(500).json(err);
      }

      console.log('Todo deleted successfully');

      res.json({
        message: 'Todo Deleted'
      });
    }
  );
});

module.exports = router;