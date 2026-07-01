const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET ALL TASKS

router.get("/board/:boardId", (req, res) => {
  const { boardId } = req.params;

  db.query(
    "SELECT * FROM tasks WHERE board_id = ?",
    [boardId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ADD TASK

router.post("/", (req, res) => {
  console.log("Task Request Body:", req.body);

  const {
    title,
    description,
    assignee,
    dueDate,
    priority,
    status,
    board_id,
  } = req.body;

  const sql = `
  INSERT INTO tasks
  (title, description, assignee, due_date, priority, status, board_id)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`;

  db.query(
    sql,
    [
      title,
      description,
      assignee,
      dueDate,
      priority,
      status,
      board_id,
    ],
    (err, result) => {
      if (err) {
        console.log("MYSQL ERROR:", err);

        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Task Added Successfully",
      });
    }
  );
});


// UPDATE TASK STATUS

router.put("/:id/status", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE tasks SET status=? WHERE id=?",
    [status, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Status Updated Successfully",
      });
    }
  );
});

// DELETE TASK

router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM tasks WHERE id=?";

  db.query(
    sql,
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Task Deleted Successfully",
      });
    }
  );
});

module.exports = router;