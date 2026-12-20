const express = require("express"); // Import Express
const router = express.Router(); // Create router
const db = require("../config/db"); // Connect to MySQL

// Save or update a student's questionnaire answers
router.post("/:studentId", (req, res) => {
  const studentId = req.params.studentId; // Get student ID
  const answers = JSON.stringify(req.body.answers); // Convert answers to JSON

  const sql = `
    INSERT INTO student_questionnaires (student_id, answers)
    VALUES (?, ?)
    ON DUPLICATE KEY UPDATE answers = VALUES(answers)
  `; // Insert or update answers

  db.query(sql, [studentId, answers], (err, result) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, message: "Questionnaire saved!" });
  });
});

// Get all students' questionnaire answers
router.get("/", (req, res) => {
  db.query(
    "SELECT student_id, answers FROM student_questionnaires",
    (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }

      res.json({ success: true, questionnaires: results });
    }
  );
});

module.exports = router; // Export router