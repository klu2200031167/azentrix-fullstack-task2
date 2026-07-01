const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Add Member
router.post("/:boardId/members", (req, res) => {
  const { boardId } = req.params;
  const { userId } = req.body;

  const sql =
    "INSERT INTO board_members (board_id, user_id) VALUES (?, ?)";

  db.query(sql, [boardId, userId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        error: "Failed to add member",
      });
    }

    res.json({
      message: "Member Added Successfully",
    });
  });
});


// Get Members
router.get("/:boardId/members", (req, res) => {
  const { boardId } = req.params;

  const sql = `
    SELECT
      users.id,
      users.name,
      users.email
    FROM board_members
    JOIN users
      ON board_members.user_id = users.id
    WHERE board_members.board_id = ?
  `;

  db.query(sql, [boardId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        error: "Failed to fetch members",
      });
    }

    res.json(result);
  });
});


// Remove Member
router.delete(
  "/:boardId/members/:userId",
  (req, res) => {
    const { boardId, userId } = req.params;

    const sql =
      "DELETE FROM board_members WHERE board_id=? AND user_id=?";

    db.query(
      sql,
      [boardId, userId],
      (err, result) => {
        if (err) {
          console.log(err);
          return res.status(500).json({
            error: "Failed to remove member",
          });
        }

        res.json({
          message: "Member Removed Successfully",
        });
      }
    );
  }
);

module.exports = router;