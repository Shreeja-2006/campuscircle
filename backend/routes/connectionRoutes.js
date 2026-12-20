
const express = require("express");
const router = express.Router();

const {
    getStudents,
    sendRequest,
    updateRequest,
    getConnections
} = require("../controllers/connectionController");

// View all students
router.get("/students", getStudents);

// Send connection request
router.post("/request", sendRequest);

// Accept or reject request
router.put("/request/:requestId", updateRequest);

// View connections
router.get("/:studentId", getConnections);

module.exports = router;
