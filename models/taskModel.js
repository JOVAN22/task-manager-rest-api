const db = require('../config/db');

exports.getAllTasks = async () => {
  const [rows] = await db.query("SELECT * FROM tasks");
  return rows;
};

exports.createTask = async (title) => {
  const [result] = await db.query(
    "INSERT INTO tasks (title) VALUES (?)",
    [title]
  );
  return result.insertId;
};

exports.updateTask = async (id, title, completed) => {
  await db.query(
    "UPDATE tasks SET title = ?, completed = ? WHERE id = ?",
    [title, completed, id]
  );
};

exports.deleteTask = async (id) => {
  await db.query(
    "DELETE FROM tasks WHERE id = ?",
    [id]
  );
};
