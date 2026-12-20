
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const chatRoutes = require("./routes/chatRoutes");
const aiRoutes = require("./routes/aiRoutes");
const gameRoutes = require("./routes/gameRoutes");
const connectionRoutes = require("./routes/connectionRoutes");
const eventRoutes = require("./routes/eventRoutes");
const rewardRoutes = require("./routes/rewardRoutes");
const studentRoutes = require("./routes/studentRoutes");
const questionnaireRoutes = require("./routes/questionnaireRoutes"); // Import questionnaire routes
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/ai", aiRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/connections", connectionRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/rewards", rewardRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/questionnaires", questionnaireRoutes); // Register questionnaire API
app.get("/test-student-route", (req, res) => {
    res.json({
        message: "Student route server is active"
    });
});

app.get("/", (req, res) => {
    res.send("Welcome to CampusCircle Backend!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "CampusCircle backend is running"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`CampusCircle server running on port ${PORT}`);
});
