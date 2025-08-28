// Di dalam file todoRoutes.js

const express = require('express');
const router = express.Router();
const pool = require('./db'); // Kita akan buat file db.js nanti

// GET all todos (Read)
router.get('/', async (req, res) => {
  try {
    const allTodos = await pool.query("SELECT * FROM todos ORDER BY id ASC");
    res.json(allTodos.rows);
  } catch (err) {
    console.error(err.message);
  }
});

// POST a new todo (Create)
router.post('/', async (req, res) => {
  try {
    const { task } = req.body;
    const newTodo = await pool.query(
      "INSERT INTO todos (task) VALUES($1) RETURNING *",
      [task]
    );
    res.json(newTodo.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});

// PUT to update a todo (Update)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { is_completed } = req.body;
    await pool.query(
      "UPDATE todos SET is_completed = $1 WHERE id = $2",
      [is_completed, id]
    );
    res.json("Todo was updated!");
  } catch (err) {
    console.error(err.message);
  }
});

// DELETE a todo (Delete)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM todos WHERE id = $1", [id]);
    res.json("Todo was deleted!");
  } catch (err) {
    console.error(err.message);
  }
});

module.exports = router;