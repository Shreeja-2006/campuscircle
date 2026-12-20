
const express = require("express");
const router = express.Router();

const {
    getEvents,
    registerEvent,
    getStudentEvents,
    getSharedEvents
} = require("../controllers/eventController");

// Get all events
router.get("/", getEvents);

// Register for an event
router.post("/register", registerEvent);

// Get events of a student
router.get("/student/:studentId", getStudentEvents);
router.get("/shared/:studentId", getSharedEvents);

module.exports = router;
