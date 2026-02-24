const Task = require('../models/taskModel');
const db = require('../config/db');

// GET all tasks with filtering + pagination
exports.getTasks = async (req, res) => {
  try {
    const { completed, page, limit } = req.query;

    let query = "SELECT * FROM tasks";
    let values = [];

    // Filtering
    if (completed !== undefined) {
      query += " WHERE completed = ?";
      values.push(completed === 'true');
    }

    // Pagination
    const pageNumber = parseInt(page) || 1;
    const limitNumber = parseInt(limit) || 10;
    const offset = (pageNumber - 1) * limitNumber;

    query += " LIMIT ? OFFSET ?";
    values.push(limitNumber, offset);

    const [rows] = await db.query(query, values);

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE new task
exports.addTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string" || title.trim().length < 3) {
      return res.status(400).json({
        message: "Title must be at least 3 characters long"
      });
    }

    const id = await Task.createTask(title.trim());

    res.status(201).json({ id, title: title.trim() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE task
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    await Task.updateTask(id, title, completed);

    res.status(200).json({ message: "Task updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await Task.deleteTask(id);

    res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
