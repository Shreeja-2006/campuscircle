import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Send, Sparkles, MessageCircle,
  CalendarDays, Gamepad2
} from "lucide-react";

function Chat() {
  const navigate = useNavigate();
const API_BASE = "http://localhost:5000";
const STUDENT_ID = 1; // Demo student ID

// Game states
const [games, setGames] = useState({});
const [activeGame, setActiveGame] = useState("");
const [questionIndex, setQuestionIndex] = useState(0);
const [gameFeedback, setGameFeedback] = useState("");
const [gameAnswer, setGameAnswer] = useState("");
const [gameLoading, setGameLoading] = useState(false);
const [gameError, setGameError] = useState("");
const [gameAnswered, setGameAnswered] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [showGames, setShowGames] = useState(false);

  const suggestions = [
    "What are you currently learning?",
    "Did you attend any recent st. events?",
    "Are you working on any projects?",
    "Would you like to collaborate on a project?"
  ];

  const eventPrompts = [
    "I noticed we both attended the AI Innovation Hackathon! What did you think of it?",
    "Which session did you enjoy most at the workshop?",
    "Are you planning to participate in another hackathon?"
  ];

  const followUpPrompts = [
    "By the way, what projects are you currently working on?",
    "What got you interested in technology?",
    "Would you like to attend an event together sometime?"
  ];
// Fetch all game questions from backend
useEffect(() => {
  const fetchGames = async () => {
    try {
      setGameError("");
      const response = await fetch(`${API_BASE}/api/games`);
      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to load games");
      }

      setGames(data.games);
    } catch (error) {
      setGameError("Unable to load games. Check backend connection.");
      console.error("Game loading error:", error);
    }
  };

  fetchGames();
}, []);
  // Send message
  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages(previous => [
      ...previous,
      { text: message, sender: "me" }
    ]);

    setMessage("");
  };

  // Insert selected suggestion
  const selectSuggestion = (text) => {
    setMessage(text);
  };

  // Demo reply
  const sendDemoReply = () => {
    setMessages(previous => [
      ...previous,
      {
        text: "That sounds interesting! Tell me more about it.",
        sender: "other"
      }
    ]);
  };

  // Send a game invitation
    const sendGame = (game) => {
    setMessages(previous => [
      ...previous,
      { text: `🎮 Let's play ${game}!`, sender: "me" }
    ]);
    setShowGames(false);
  };

  // PASTE ALL GAME FUNCTIONS HERE
// Open selected game
const openGame = (gameName) => {
  setActiveGame(gameName);
  setQuestionIndex(0);
  setGameFeedback("");
  setGameAnswer("");
  setGameError("");
  setGameAnswered(false);
};

// Submit answer to backend
const submitGameAnswer = async (endpoint, body) => {
  try {
    setGameLoading(true);
    setGameError("");

    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const result = await response.json();

    if (!response.ok || result.success === false) {
      throw new Error(result.message || "Submission failed");
    }

    const correct = result.correct ?? result.isCorrect;
    const points = result.points ?? (correct ? 10 : 0);

    setGameFeedback(
      result.message ||
      (activeGame === "wouldYouRather"
        ? `You selected ${result.selectedOption || body.choice}!`
        : correct
          ? `Correct! You earned ${points} coins! 🎉`
          : "Answer submitted!")
    );

    setGameAnswered(true);
    setGameAnswer("");
  } catch (error) {
    setGameError(error.message);
  } finally {
    setGameLoading(false);
  }
};

// Would You Rather
const chooseOption = (choice) => {
  const question = games.wouldYouRather?.[questionIndex];
  if (!question) return;

  submitGameAnswer("/api/games/would-you-rather/choose", {
    questionId: question.id,
    studentId: STUDENT_ID,
    choice
  });
};

// Quick Quiz
const submitQuiz = (answer) => {
  const question = games.quickQuiz?.[questionIndex];
  if (!question) return;

  submitGameAnswer("/api/games/quiz/answer", {
    questionId: question.id,
    studentId: STUDENT_ID,
    answer
  });
};

// Guess the Word
const submitWord = () => {
  const question = games.guessWord?.[questionIndex];
  if (!question || !gameAnswer.trim()) return;

  submitGameAnswer("/api/games/guess-word/answer", {
    questionId: question.id,
    studentId: STUDENT_ID,
    guess: gameAnswer.trim().toUpperCase()
  });
};

// Next question
const nextQuestion = () => {
  const questions = games[activeGame] || [];

  if (questionIndex + 1 < questions.length) {
    setQuestionIndex(previous => previous + 1);
    setGameFeedback("");
    setGameAnswer("");
    setGameAnswered(false);
  } else {
    setActiveGame("");
    setGameFeedback("");
  }
};
  return (
    <div className="min-h-screen bg-[#171719] text-white flex">
      <main className="flex-1 p-5 md:p-8 max-w-6xl mx-auto w-full">

        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate("/")} className="p-3 bg-[#242529] rounded-xl">
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-2xl font-bold">Messages</h1>
            <p className="text-gray-400 text-sm">Build meaningful connections.</p>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-5">

          {/* Conversations */}
          <section className="bg-[#242529] rounded-2xl p-5 border border-white/5">
            <h2 className="font-bold mb-5">Your Conversations</h2>

            <div className="flex items-center gap-3 bg-[#393044] rounded-xl p-3">
              <div className="w-11 h-11 rounded-full bg-purple-500 flex items-center justify-center font-bold">
                A
              </div>

              <div>
                <h3 className="font-semibold">Ananya Sharma</h3>
                <p className="text-xs text-gray-400">CampusCircle connection</p>
              </div>
            </div>
          </section>

          {/* Chat section */}
          <section className="md:col-span-2 bg-[#242529] rounded-2xl border border-white/5 flex flex-col min-h-[650px]">

            {/* Chat header */}
            <div className="p-5 border-b border-white/10 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-purple-500 flex items-center justify-center font-bold">
                A
              </div>

              <div>
                <h3 className="font-semibold">Ananya Sharma</h3>
                <p className="text-xs text-green-400">Connected on CampusCircle</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4">

              {messages.length === 0 && (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <Sparkles size={35} className="mx-auto text-purple-400 mb-4" />
                    <h3 className="font-semibold text-lg">
                      Every connection starts somewhere!
                    </h3>
                    <p className="text-gray-400 text-sm mt-2">
                      Say hello and start a meaningful conversation.
                    </p>
                  </div>
                </div>
              )}

              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                    msg.sender === "me"
                      ? "bg-purple-500 text-black rounded-br-sm"
                      : "bg-[#393044] text-white rounded-bl-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

            </div>

            {/* Conversation suggestions */}
            <div className="p-5 border-t border-white/10">

              <div className="flex items-center gap-2 mb-4 text-purple-300 text-sm">
                <Sparkles size={17} />
                AI Conversation Starters
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => selectSuggestion(item)}
                    className="text-xs bg-white/5 hover:bg-purple-500/20 border border-white/10 rounded-full px-3 py-2"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Shared event prompts */}
              <div className="mb-4">
                <p className="text-xs text-green-400 flex items-center gap-2 mb-2">
                  <CalendarDays size={15} />
                  Shared Event Prompts
                </p>

                <div className="flex flex-wrap gap-2">
                  {eventPrompts.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => selectSuggestion(item)}
                      className="text-xs bg-green-500/10 text-green-300 border border-green-500/20 rounded-full px-3 py-2"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Follow-up suggestions */}
              <div className="mb-4">
                <p className="text-xs text-pink-400 mb-2">
                  Keep the conversation going
                </p>

                <div className="flex flex-wrap gap-2">
                  {followUpPrompts.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => selectSuggestion(item)}
                      className="text-xs bg-pink-500/10 text-pink-300 border border-pink-500/20 rounded-full px-3 py-2"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

             {/* Chat games */}
{/* Chat Games */}
<button
  onClick={() => setShowGames(!showGames)}
  className="flex items-center gap-2 text-sm text-purple-300 mb-4"
>
  <Gamepad2 size={17} />
  Play a chat game
</button>

{showGames && (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
    {[
      { key: "wouldYouRather", name: "Would You Rather", emoji: "🤔", description: "Choose between two options" },
      { key: "quickQuiz", name: "Quick Quiz", emoji: "🧠", description: "Answer questions and earn points" },
      { key: "guessWord", name: "Guess the Word", emoji: "🔤", description: "Guess words using hints" }
    ].map(game => (
      <button
        key={game.key}
        onClick={() => openGame(game.key)}
        className="bg-purple-500/10 border border-purple-400/30 hover:bg-purple-500/20 rounded-xl p-4 text-left"
      >
        <div className="text-2xl mb-2">{game.emoji}</div>
        <h3 className="font-semibold text-sm">{game.name}</h3>
        <p className="text-xs text-gray-400 mt-1">{game.description}</p>
      </button>
    ))}
  </div>
)}

{/* Active Game */}
{activeGame && (
  <div className="bg-[#171719] border border-purple-400/30 rounded-xl p-5 mb-4">
    <div className="flex justify-between items-center mb-4">
      <h3 className="font-bold text-purple-300">
        {activeGame === "wouldYouRather" && "🤔 Would You Rather"}
        {activeGame === "quickQuiz" && "🧠 Quick Quiz"}
        {activeGame === "guessWord" && "🔤 Guess the Word"}
      </h3>
      <button onClick={() => setActiveGame("")} className="text-gray-400">✕</button>
    </div>

    {gameLoading && <p className="text-purple-300 text-sm">Submitting...</p>}
    {gameError && <p className="text-red-400 text-sm mb-3">{gameError}</p>}

    {(() => {
      const question = games[activeGame]?.[questionIndex];

      if (!question) {
        return <p className="text-gray-400 text-sm">No questions available.</p>;
      }

      return (
        <>
          <p className="text-xs text-gray-500 mb-3">
            Question {questionIndex + 1} of {games[activeGame].length}
          </p>

          {activeGame === "wouldYouRather" && (
            <>
              <p className="mb-4">{question.question}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                <button disabled={gameAnswered || gameLoading} onClick={() => chooseOption("A")} className="bg-purple-500/20 rounded-xl p-4 disabled:opacity-50">
                  {question.optionA}
                </button>
                <button disabled={gameAnswered || gameLoading} onClick={() => chooseOption("B")} className="bg-pink-500/20 rounded-xl p-4 disabled:opacity-50">
                  {question.optionB}
                </button>
              </div>
            </>
          )}

          {activeGame === "quickQuiz" && (
            <>
              <p className="mb-4">{question.question}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {question.options?.map(option => (
                  <button key={option} disabled={gameAnswered || gameLoading} onClick={() => submitQuiz(option)} className="bg-purple-500/20 rounded-xl p-3 disabled:opacity-50">
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {activeGame === "guessWord" && (
            <>
              <p className="text-gray-400 text-sm mb-3">Hint: {question.hint}</p>
              <div className="flex gap-2">
                <input
                  value={gameAnswer}
                  onChange={e => setGameAnswer(e.target.value)}
                  disabled={gameAnswered || gameLoading}
                  placeholder="Enter your guess..."
                  className="flex-1 bg-[#242529] rounded-lg px-3 py-2 outline-none"
                />
                <button disabled={gameAnswered || gameLoading || !gameAnswer.trim()} onClick={submitWord} className="bg-purple-500 px-4 rounded-lg disabled:opacity-50">
                  Guess
                </button>
              </div>
            </>
          )}

          {gameFeedback && (
            <p className="mt-4 text-sm text-green-300 bg-green-500/10 p-3 rounded-lg">
              {gameFeedback}
            </p>
          )}

          {gameAnswered && (
            <button onClick={nextQuestion} className="mt-4 w-full bg-purple-500 rounded-lg py-2 text-sm font-semibold">
              Next Question
            </button>
          )}
        </>
      );
    })()}
  </div>
)}
              {/* Message input */}
              <div className="flex gap-3">
                <input
                  type="text"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter") sendMessage();
                  }}
                  placeholder="Write a message..."
                  className="flex-1 bg-[#171719] rounded-xl px-4 py-3 outline-none border border-white/10"
                />

                <button
                  onClick={sendMessage}
                  className="bg-[#B98AFF] text-black p-3 rounded-xl"
                >
                  <Send size={20} />
                </button>
              </div>

            </div>
          </section>
        </div>

        {/* Demo reply button */}
        <button
          onClick={sendDemoReply}
          className="mt-4 text-xs text-gray-500 hover:text-purple-300"
        >
          Simulate Ananya's reply (Demo)
        </button>

      </main>
    </div>
  );
}

export default Chat;