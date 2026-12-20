import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, Save } from "lucide-react";

// Questionnaire sections and questions
const sections = [
  {
    title: "About You",
    description: "Tell us about your academic background.",
    questions: [
      { id: "year", label: "Which year are you studying?", options: ["1st Year", "2nd Year", "3rd Year", "4th Year"] },
      { id: "branch", label: "What is your branch?", options: ["CSE", "AIML", "Data Science", "ECE", "EEE", "Mechanical", "Other"] },
      { id: "interests", label: "What are your main interests?", options: ["Technology", "Arts & Design", "Business", "Sports", "Research", "Cultural Activities"] }
    ]
  },
  {
    title: "Career Goals",
    description: "Understand your future ambitions.",
    questions: [
      { id: "careerGoal", label: "What is your dream career?", options: ["AI / ML Engineer", "Software Developer", "Data Scientist", "Cybersecurity Engineer", "Entrepreneur", "Researcher", "Other"] },
      { id: "careerStage", label: "What are you currently focusing on?", options: ["Learning fundamentals", "Building projects", "Internship preparation", "Placement preparation", "Higher studies", "Starting a business"] },
      { id: "careerField", label: "Which field interests you most?", options: ["Artificial Intelligence", "Web Development", "Cloud Computing", "Cybersecurity", "Data Science", "App Development", "Design"] }
    ]
  },
  {
    title: "Skills & Learning",
    description: "Find students who can learn and grow with you.",
    questions: [
      { id: "programming", label: "Which programming language do you prefer?", options: ["Java", "Python", "C", "C++", "JavaScript", "Other"] },
      { id: "skillLevel", label: "How would you describe your technical level?", options: ["Beginner", "Intermediate", "Advanced"] },
      { id: "learningStyle", label: "How do you prefer learning?", options: ["Hands-on projects", "Online courses", "Group discussions", "Reading and research", "Mentorship"] }
    ]
  },
  {
    title: "Projects & Collaboration",
    description: "Discover your ideal teammates.",
    questions: [
      { id: "collaboration", label: "What type of collaboration interests you?", options: ["Hackathon teams", "Academic projects", "Research opportunities", "Startup ideas", "Open-source projects"] },
      { id: "teamRole", label: "Which role do you prefer in a team?", options: ["Team Leader", "Developer", "Designer", "Researcher", "Presenter", "Flexible"] },
      { id: "projectInterest", label: "What projects would you like to build?", options: ["AI Projects", "Web Applications", "Mobile Apps", "IoT Projects", "Data Science Projects", "Social Impact Projects"] }
    ]
  },
  {
    title: "Personality & Interests",
    description: "Help us understand what makes you unique.",
    questions: [
      { id: "personality", label: "How would you describe yourself?", options: ["Introvert", "Extrovert", "Ambivert"] },
      { id: "hobbies", label: "What do you enjoy outside academics?", options: ["Reading", "Music and Dance", "Sports", "Gaming", "Photography", "Travel", "Creative Arts"] },
      { id: "socialPreference", label: "How do you prefer connecting with people?", options: ["One-to-one conversations", "Small groups", "Large communities", "Online discussions"] }
    ]
  },
  {
    title: "Campus Life",
    description: "Find activities and communities you'll enjoy.",
    questions: [
      { id: "preferredActivity", label: "Which campus activities do you prefer?", options: ["Technical events", "Cultural events", "Sports", "Workshops", "Networking meetups", "Hackathons"] },
      { id: "community", label: "Which community would you join?", options: ["AI & ML", "Web Development", "Design", "Entrepreneurship", "Competitive Programming", "Arts & Culture", "Sports"] },
      { id: "eventFrequency", label: "How often would you like to attend events?", options: ["Every week", "Twice a month", "Once a month", "Occasionally"] }
    ]
  }
];

function Questionnaire() {
  const navigate = useNavigate();

  // Load previously saved answers
  const [answers, setAnswers] = useState(() => {
    return JSON.parse(localStorage.getItem("campuscircle_questionnaire") || "{}");
  });

  // Update an answer
  const updateAnswer = (id, value) => {
    setAnswers(previous => ({ ...previous, [id]: value }));
  };

  // Save all answers
// Save questionnaire answers to localStorage and MySQL
const saveAnswers = async () => {
  localStorage.setItem("campuscircle_questionnaire", JSON.stringify(answers));

  try {
    const response = await fetch("http://localhost:5000/api/questionnaires/2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers })
    });

    const result = await response.json();

    if (!response.ok) throw new Error(result.message);

    alert("Questionnaire saved successfully!");
    navigate("/");
  } catch (error) {
    alert("Failed to save questionnaire: " + error.message);
  }
};

  // Count completed questions
  const completed = sections.reduce(
    (total, section) => total + section.questions.filter(q => answers[q.id]).length,
    0
  );

  const total = sections.reduce((sum, section) => sum + section.questions.length, 0);

  return (
    <div className="min-h-screen bg-[#171719] text-white p-5 md:p-8">
      <div className="max-w-4xl mx-auto">

        {/* Back button */}
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8">
          <ArrowLeft size={20} /> Back to Network
        </button>

        {/* Page heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="text-purple-400" size={30} />
            <h1 className="text-3xl font-bold">Get to Know You</h1>
          </div>
          <p className="text-gray-400">Answer these questions to discover students with similar goals, skills and interests.</p>
        </div>

        {/* Progress */}
        <div className="bg-[#242529] rounded-2xl p-5 mb-6">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-gray-300">Your progress</span>
            <span className="text-purple-300">{completed}/{total} answered</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(completed / total) * 100}%` }} />
          </div>
        </div>

        {/* Questionnaire sections */}
        {sections.map((section, index) => (
          <section key={section.title} className="bg-[#242529] rounded-2xl p-6 mb-6 border border-white/5">
            <h2 className="text-xl font-bold mb-2">
              {index + 1}. {section.title}
            </h2>
            <p className="text-gray-400 text-sm mb-6">{section.description}</p>

            <div className="space-y-6">
              {section.questions.map((question, qIndex) => (
                <div key={question.id}>
                  <label className="block text-sm font-semibold mb-3">
                    {qIndex + 1}. {question.label}
                  </label>

                  <select
                    value={answers[question.id] || ""}
                    onChange={e => updateAnswer(question.id, e.target.value)}
                    className="w-full bg-[#171719] border border-white/10 rounded-xl p-3 outline-none focus:border-purple-400"
                  >
                    <option value="">Choose your answer</option>
                    {question.options.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Save button */}
        <button onClick={saveAnswers} className="w-full bg-[#B98AFF] text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-purple-300">
          <Save size={20} /> Save My Preferences
        </button>

      </div>
    </div>
  );
}

export default Questionnaire;