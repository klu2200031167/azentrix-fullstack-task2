const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET ALL BOARDS
router.get("/", (req, res) => {
  const sql = `
    SELECT
      boards.id,
      boards.name,
      boards.created_by,
      users.name AS creator_name
    FROM boards
    LEFT JOIN users
      ON boards.created_by = users.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// CREATE BOARD
router.post("/", (req, res) => {
  const { name, created_by } = req.body;

  db.query(
    "INSERT INTO boards(name, created_by) VALUES (?, ?)",
    [name, created_by],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Board Created Successfully",
      });
    }
  );
});

// DELETE BOARD
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM boards WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Board Deleted Successfully",
      });
    }
  );
});

module.exports = router;