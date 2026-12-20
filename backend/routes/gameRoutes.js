
const express = require("express");
const router = express.Router();

const {
    getGames,
    chooseOption,
    submitQuizAnswer,
    submitWordGuess
} = require("../controllers/gameController");

// Get all game questions
router.get("/", getGames);

// Would You Rather
router.post("/would-you-rather/choose", chooseOption);

// Quick Quiz
router.post("/quiz/answer", submitQuizAnswer);

// Guess the Word
router.post("/guess-word/answer", submitWordGuess);

module.exports = router;
