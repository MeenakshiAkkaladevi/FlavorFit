const jwt = require("jsonwebtoken");
const db = require("../config/db");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  const { name, age, email, password, role, allergies, healthConditions } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (name, age, email, password, role, allergies, healthConditions)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      age,
      email,
      hashedPassword,
      role,
      JSON.stringify(allergies),
      JSON.stringify(healthConditions)
    ],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "User registered successfully" });
    }
  );
};
const login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    const token = jwt.sign(
  { id: user.id, role: user.role },
  "flavorfit_secret_key",
  { expiresIn: "1h" }
);

res.json({
  message: "Login successful",
  token,
  user: {
    id: user.id,
    name: user.name,
    role: user.role
  }
});
  });
};

module.exports = { register, login };