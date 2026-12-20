import { useState, useEffect } from "react"; // React state and API loading
import { useNavigate } from "react-router-dom"; // Page navigation
import {
  ArrowLeft, Search, Users, Code, Sparkles,
  MessageCircle, UserPlus, Briefcase
} from "lucide-react"; // Icons

const API_BASE = "http://localhost:5000"; // Backend URL

function Discover() {
  const navigate = useNavigate(); // Navigation function

  const [search, setSearch] = useState(""); // Search input
  const [activeSkill, setActiveSkill] = useState("All"); // Selected skill filter
  const [sentRequests, setSentRequests] = useState([]); // Sent connection requests
  const [students, setStudents] = useState([]); // Actual students from database
  const [questionnaires, setQuestionnaires] = useState([]); // All students' questionnaire answers
  const [loading, setLoading] = useState(true); // API loading status
  const [error, setError] = useState(""); // API error message

  // Load questionnaire answers from localStorage
  const myAnswers = JSON.parse(
    localStorage.getItem("campuscircle_questionnaire") || "{}"
  );

  // Fetch actual students from backend
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE}/api/connections/students`
        ); // Request student data

        const data = await response.json(); // Convert response to JSON

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch students");
        }

        // Convert backend data into the format used by the UI
        const formattedStudents = data.students.map((student) => ({
          id: student.id,
          name: student.name,
          branch: student.course || "Not specified",
          year: student.year_of_study
            ? `${student.year_of_study}${student.year_of_study === 1 ? "st" : student.year_of_study === 2 ? "nd" : student.year_of_study === 3 ? "rd" : "th"} Year`
            : "Year not specified",
          skills: student.skills
            ? student.skills.split(",").map(skill => skill.trim())
            : [],
          interests: student.interests
            ? student.interests.split(",").map(interest => interest.trim())
            : [],
          project: student.bio || "No project information available",
          match: 0,
          avatar: student.name.charAt(0).toUpperCase()
        }));

        setStudents(formattedStudents); // Save students in state
      } catch (error) {
        console.error("Student loading error:", error);
        setError("Unable to load students. Check your backend connection.");
      } finally {
        setLoading(false); // Stop loading
      }
    };

    fetchStudents(); // Run API request
  }, []);
  // Fetch questionnaire answers of all students
  useEffect(() => {
    const fetchQuestionnaires = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/questionnaires`);
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error("Unable to fetch questionnaires");
        }
        setQuestionnaires(data.questionnaires);
      } catch (error) {
        console.error("Questionnaire fetch error:", error);
      }
    };
    fetchQuestionnaires();
  }, []);
 // Calculate compatibility using questionnaire answers
const calculateMatch = (student) => {
      // Find this student's saved questionnaire
  const peerRecord = questionnaires.find(
    item => Number(item.student_id) === Number(student.id)
  );

  // Convert saved answers into an object
  const peerAnswers = peerRecord
    ? (typeof peerRecord.answers === "string"
        ? JSON.parse(peerRecord.answers)
        : peerRecord.answers)
    : {};
  // Combine the student's available profile information
  const profileText = [
    student.branch,
    student.year,
    ...student.skills,
    ...student.interests,
    student.project
  ].join(" ").toLowerCase();

  // Convert related terms into common keywords
  const keywordGroups = {
    "ai": ["ai", "artificial intelligence", "machine learning", "ml"],
    "ai / ml engineer": ["ai", "artificial intelligence", "machine learning", "ml"],
    "artificial intelligence": ["ai", "artificial intelligence", "machine learning", "ml"],
    "data scientist": ["data science", "data scientist", "python", "analytics"],
    "software developer": ["software", "development", "java", "python", "react"],
    "web development": ["web", "react", "javascript", "html", "node"],
    "cybersecurity engineer": ["cybersecurity", "security"],
    "data science": ["data science", "data scientist", "python", "analytics"],
    "app development": ["app", "java", "mobile"],
    "hackathon teams": ["hackathon", "coding", "technology"],
    "hackathons": ["hackathon", "coding", "technology"],
    "ai projects": ["ai", "artificial intelligence", "machine learning"],
    "web applications": ["web", "react", "javascript", "node"],
    "data science projects": ["data science", "python", "analytics"],
    "java": ["java"],
    "python": ["python"],
    "javascript": ["javascript", "react", "node"],
    "c++": ["c++", "cpp"],
    "c": ["c", "c programming"],
    "cse": ["cse", "computer science"],
    "aiml": ["aiml", "ai", "machine learning"],
    "research": ["research", "technology", "science"],
    "technology": ["technology", "coding", "software", "ai"],
    "arts & design": ["design", "creative", "arts"],
    "competitive programming": ["programming", "coding", "java", "python"]
  };

  // Get keywords for a questionnaire answer
  const getKeywords = (answer) => {
    if (!answer) return [];

    const normalized = answer.toLowerCase().trim();

    return keywordGroups[normalized] || [
      ...normalized.split(/[\s/&]+/).filter(word => word.length > 2)
    ];
  };

  // Only compare answers that have corresponding profile information
    // Compare all 18 questionnaire answers between students
  const questionnaireFields = [
    { key: "year", weight: 1 },
    { key: "branch", weight: 2 },
    { key: "interests", weight: 3 },
    { key: "careerGoal", weight: 3 },
    { key: "careerStage", weight: 2 },
    { key: "careerField", weight: 3 },
    { key: "programming", weight: 3 },
    { key: "skillLevel", weight: 2 },
    { key: "learningStyle", weight: 2 },
    { key: "collaboration", weight: 2 },
    { key: "teamRole", weight: 2 },
    { key: "projectInterest", weight: 3 },
    { key: "personality", weight: 1 },
    { key: "hobbies", weight: 2 },
    { key: "socialPreference", weight: 2 },
    { key: "preferredActivity", weight: 2 },
    { key: "community", weight: 3 },
    { key: "eventFrequency", weight: 1 }
  ];

  // Keep fields answered by both students
  const commonFields = questionnaireFields.filter(({ key }) =>
    myAnswers[key] && peerAnswers[key]
  );
console.log("My answers:", myAnswers);
console.log("Peer answers:", peerAnswers);
console.log("Common fields:", commonFields);
  // No common answers means no questionnaire match
  if (commonFields.length === 0) return 0;

  let earnedScore = 0;
  let maximumScore = 0;

  commonFields.forEach(({ key, weight }) => {
    const myKeywords = getKeywords(
      Array.isArray(myAnswers[key]) ? myAnswers[key].join(" ") : String(myAnswers[key])
    );

    const peerKeywords = getKeywords(
      Array.isArray(peerAnswers[key]) ? peerAnswers[key].join(" ") : String(peerAnswers[key])
    );

    maximumScore += weight;

    // Check whether both students share an answer keyword
    const matched = myKeywords.some(keyword =>
      peerKeywords.includes(keyword)
    );

    if (matched) earnedScore += weight;
  });

  // Return weighted compatibility percentage
  return Math.round((earnedScore / maximumScore) * 100);
};
  
  // Available skill filters
  const skills = [
    "All", "Python", "Java", "React",
    "AI", "Machine Learning", "UI/UX"
  ];

  // Calculate match scores, search and filter students
  const filteredStudents = students
    .map(student => ({
      ...student,
      match: calculateMatch(student)
    }))
    .filter(student => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.skills.some(skill =>
          skill.toLowerCase().includes(search.toLowerCase())
        ) ||
        student.interests.some(interest =>
          interest.toLowerCase().includes(search.toLowerCase())
        );

      const matchesSkill =
        activeSkill === "All" ||
        student.skills.some(skill =>
          skill.toLowerCase() === activeSkill.toLowerCase()
        );

      return matchesSearch && matchesSkill;
    })
    .sort((a, b) => b.match - a.match); // Highest matches first

  // Send or cancel connection request (local UI state for now)
  const toggleRequest = (id) => {
    setSentRequests(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#171719] text-white p-5 md:p-8">
      <main className="max-w-6xl mx-auto">

        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate("/")}
            className="p-3 bg-[#242529] rounded-xl"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Discover Students</h1>
            <p className="text-gray-400 text-sm">
              Find people who share your interests and goals.
            </p>
          </div>
        </header>

        {/* Introduction */}
        <section className="bg-gradient-to-r from-purple-600/30 to-pink-500/10 border border-purple-400/20 rounded-2xl p-6 mb-7">
          <div className="flex items-center gap-2 text-purple-300 mb-3">
            <Sparkles size={22} />
            <span className="font-semibold">Find your people</span>
          </div>
          <h2 className="text-xl font-bold mb-2">
            Discover your next collaborator!
          </h2>
          <p className="text-sm text-gray-300">
            Explore students based on their skills, interests and projects.
            Build connections that help you grow.
          </p>
        </section>

        {/* Search */}
        <div className="relative mb-5">
          <Search
            className="absolute left-4 top-3.5 text-gray-400"
            size={19}
          />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search students, skills or interests..."
            className="w-full bg-[#242529] border border-white/10 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-purple-400"
          />
        </div>

        {/* Skill filters */}
        <div className="flex flex-wrap gap-2 mb-7">
          {skills.map(skill => (
            <button
              key={skill}
              onClick={() => setActiveSkill(skill)}
              className={`px-4 py-2 rounded-full text-sm ${
                activeSkill === skill
                  ? "bg-purple-500 text-white"
                  : "bg-[#242529] text-gray-400 hover:bg-purple-500/20"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="text-center py-16 text-gray-400">
            Loading students...
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="text-center py-16 text-red-400">
            {error}
          </div>
        )}

        {/* Results count */}
        {!loading && !error && (
          <>
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-lg">Suggested Students</h2>
              <span className="text-xs text-gray-400">
                {filteredStudents.length} students found
              </span>
            </div>

            {/* Student cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStudents.map(student => {
                const requested = sentRequests.includes(student.id);

                return (
                  <div
                    key={student.id}
                    className="bg-[#242529] border border-white/5 rounded-2xl p-5 hover:border-purple-400/40 transition"
                  >
                    {/* Student information */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center font-bold text-lg">
                        {student.avatar}
                      </div>

                      <div>
                        <h3 className="font-bold">{student.name}</h3>
                        <p className="text-xs text-gray-400">
                          {student.branch} • {student.year}
                        </p>
                      </div>
                    </div>

                    {/* Match percentage */}
                    <div className="flex items-center justify-between bg-purple-500/10 rounded-lg p-3 mb-4">
                      <span className="text-xs text-gray-300">
                        Questionnaire compatibility
                      </span>
                      <span className="text-sm font-bold text-purple-300">
                        {student.match}% match
                      </span>
                    </div>

                    {/* Skills */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-400 mb-2 flex items-center gap-2">
                        <Code size={14} /> Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {student.skills.map(skill => (
                          <span
                            key={skill}
                            className="text-xs bg-white/5 px-3 py-1.5 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interests */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-400 mb-2">
                        Interests
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {student.interests.map(interest => (
                          <span
                            key={interest}
                            className="text-xs bg-pink-500/10 text-pink-300 px-3 py-1.5 rounded-full"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* About student */}
                    <div className="bg-[#171719] rounded-xl p-3 mb-5">
                      <p className="text-xs text-gray-400 flex items-center gap-2 mb-2">
                        <Briefcase size={14} /> About
                      </p>
                      <p className="text-sm font-medium">
                        {student.project}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleRequest(student.id)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${
                          requested
                            ? "bg-white/10 text-gray-300"
                            : "bg-purple-500 hover:bg-purple-600"
                        }`}
                      >
                        <UserPlus size={16} />
                        {requested ? "Cancel Request" : "Connect"}
                      </button>

                      <button
                        onClick={() => navigate("/chat")}
                        className="p-3 bg-white/5 hover:bg-purple-500/20 rounded-xl"
                        title="Message"
                      >
                        <MessageCircle size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Empty state */}
            {filteredStudents.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <Users size={35} className="mx-auto mb-3" />
                <p>No students found. Try another search.</p>
              </div>
            )}
          </>
        )}

      </main>
    </div>
  );

}
export default Discover;