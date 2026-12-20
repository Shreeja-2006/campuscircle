
const games = {
    wouldYouRather: [
        {
            id: 1,
            question: "Would you rather?",
            optionA: "Travel the world 🌍",
            optionB: "Become a successful entrepreneur 🚀"
        },
        {
            id: 2,
            question: "Would you rather?",
            optionA: "Work from home 🏠",
            optionB: "Work from an office 🏢"
        },
        {
            id: 3,
            question: "Would you rather?",
            optionA: "Attend a hackathon 💻",
            optionB: "Go on a trip with friends ✈️"
        }
    ],

    quickQuiz: [
        {
            id: 1,
            question: "Which language is primarily used for Android development?",
            options: ["Java", "HTML", "SQL", "CSS"],
            answer: "Java"
        },
        {
            id: 2,
            question: "What does AI stand for?",
            options: [
                "Automatic Internet",
                "Artificial Intelligence",
                "Advanced Information",
                "Applied Interface"
            ],
            answer: "Artificial Intelligence"
        },
        {
            id: 3,
            question: "Which data structure follows FIFO?",
            options: ["Stack", "Tree", "Queue", "Graph"],
            answer: "Queue"
        }
    ],

    guessWord: [
        {
            id: 1,
            word: "PYTHON",
            hint: "A popular programming language named after a snake."
        },
        {
            id: 2,
            word: "HACKATHON",
            hint: "An event where people build projects and solve problems."
        },
        {
            id: 3,
            word: "DATABASE",
            hint: "A place where organized information is stored."
        }
    ]
};

// Get questions for all games
const getGames = (req, res) => {
    res.json({
        success: true,
        games: {
            wouldYouRather: games.wouldYouRather,
            quickQuiz: games.quickQuiz.map(({ answer, ...question }) => question),
            guessWord: games.guessWord.map(({ word, ...question }) => question)
        }
    });
};

// Submit Would You Rather choice
const chooseOption = (req, res) => {
    const { questionId, studentId, choice } = req.body;

    const question = games.wouldYouRather.find(
        item => item.id === Number(questionId)
    );

    if (!question || !studentId || !["A", "B"].includes(choice)) {
        return res.status(400).json({
            success: false,
            message: "Invalid question, student or choice."
        });
    }

    res.json({
        success: true,
        message: "Choice submitted successfully!",
        studentId,
        questionId: question.id,
        selectedOption: choice === "A"
            ? question.optionA
            : question.optionB
    });
};

// Submit Quick Quiz answer
const submitQuizAnswer = (req, res) => {
    const { questionId, studentId, answer } = req.body;

    const question = games.quickQuiz.find(
        item => item.id === Number(questionId)
    );

    if (!question || !studentId || typeof answer !== "string") {
        return res.status(400).json({
            success: false,
            message: "Invalid question, student or answer."
        });
    }

    const isCorrect =
        answer.trim().toLowerCase() === question.answer.toLowerCase();

    res.json({
        success: true,
        correct: isCorrect,
        points: isCorrect ? 10 : 0,
        message: isCorrect ? "Correct answer!" : "Better luck next time!"
    });
};

// Submit Guess the Word answer
const submitWordGuess = (req, res) => {
    const { questionId, studentId, guess } = req.body;

    const question = games.guessWord.find(
        item => item.id === Number(questionId)
    );

    if (!question || !studentId || typeof guess !== "string") {
        return res.status(400).json({
            success: false,
            message: "Invalid question, student or guess."
        });
    }

    const isCorrect =
        guess.trim().toLowerCase() === question.word.toLowerCase();

    res.json({
        success: true,
        correct: isCorrect,
        points: isCorrect ? 10 : 0,
        message: isCorrect ? "You guessed it!" : "Not quite! Try again."
    });
};

module.exports = {
    getGames,
    chooseOption,
    submitQuizAnswer,
    submitWordGuess
};
