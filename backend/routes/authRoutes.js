const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const db = require("../config/db");

// ================= REGISTER =================

router.post("/register", (req, res) => {
  const { name, email, password, role } = req.body;

  const checkUser =
    "SELECT * FROM users WHERE email=?";

  db.query(checkUser, [email], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length > 0) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const sql =
      "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)";

    db.query(
      sql,
      [name, email, password, role || "member"],
      (err, result) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: "User Registered Successfully",
        });
      }
    );
  });
});

// ================= LOGIN =================

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=?";

  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const user = result[0];

    if (password !== user.password) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  });
});

module.exports = router;