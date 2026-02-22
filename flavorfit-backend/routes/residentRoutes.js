const express = require("express");
const router = express.Router();

const {
  addResident,
  getResidents,
  checkAllergy
} = require("../controllers/residentController");

router.post("/", addResident);
router.get("/", getResidents);
router.post("/check-allergy", checkAllergy);

module.exports = router;