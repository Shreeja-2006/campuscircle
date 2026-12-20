
const express = require("express");
const router = express.Router();

const {
    getStudentRewards
} = require("../controllers/rewardController");

// Get student rewards and activity
router.get("/:studentId", getStudentRewards);

module.exports = router;
