const db = require("../config/db");

// Add Resident
const addResident = (req, res) => {
  const { name, allergies, medicalCondition } = req.body;

  const sql =
    "INSERT INTO residents (name, allergies, medical_condition) VALUES (?, ?, ?)";

  db.query(sql, [name, allergies, medicalCondition], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json({ message: "Resident added successfully" });
  });
};

// Get All Residents
const getResidents = (req, res) => {
  const sql = "SELECT * FROM residents";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(results);
  });
};


// Allergy Check
const checkAllergy = (req, res) => {
  const { allergies, meal } = req.body;

  if (!allergies || !meal) {
    return res.status(400).json({ error: "Missing data" });
  }

  const allergyList = allergies.toLowerCase().split(",");

  const unsafe = allergyList.some((a) =>
    meal.toLowerCase().includes(a.trim())
  );

  if (unsafe) {
    return res.json({ safe: false, message: "Meal is NOT safe" });
  }

  res.json({ safe: true, message: "Meal is safe" });
};
module.exports = {
  addResident,
  getResidents,
  checkAllergy
};