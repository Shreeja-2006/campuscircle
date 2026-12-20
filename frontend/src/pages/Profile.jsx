import { useState, useEffect } from "react";
import { getStudentProfile } from "../services/api"; // React state
import { useNavigate } from "react-router-dom"; // Page navigation
import {
  ArrowLeft, Edit, MapPin, Users, Briefcase,
  CalendarDays, Code, Plus, Save, X, Sparkles
} from "lucide-react"; // Icons

const defaultStudent = {
  name: "Sai Shreeja",
  college: "KL University",
  branch: "Computer Science and Engineering",
  year: "3rd Year",
  bio: "Aspiring AI Engineer | Interested in building meaningful connections and innovative projects.",
  skills: ["Python", "Java", "React", "Machine Learning", "Generative AI"],
  interests: ["Artificial Intelligence", "Hackathons", "Web Development", "Technology"],
  connections: 128,
  projects: [
    { name: "KL University Chatbot", description: "An AI-powered university chatbot using RAG." },
    { name: "CampusCircle", description: "A platform for meaningful student connections." }
  ],
  events: [
    { name: "AI Innovation Hackathon", date: "December 2026" },
    { name: "Design Thinking Workshop", date: "December 2026" }
  ]
};

function Profile() {
  const navigate = useNavigate(); // Navigation hook

  // Load saved profile or default profile
 const [student, setStudent] = useState(defaultStudent);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchProfile = async () => {
        try {
            const result = await getStudentProfile(1);

            if (result.success) {
                const profile = result.profile;

                setStudent(previous => ({
                    ...previous,
                    name: profile.name,
                    college: profile.college,
                    branch: profile.course,
                    year: `${profile.year_of_study}rd Year`,
                    bio: profile.bio,
                    skills: profile.skills
                        ? profile.skills.split(",").map(item => item.trim())
                        : [],
                    interests: profile.interests
                        ? profile.interests.split(",").map(item => item.trim())
                        : [],
                    connections: profile.totalConnections,
                }));
            }
        } catch (error) {
            console.error("Profile fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    fetchProfile();
}, []);

  const [isEditing, setIsEditing] = useState(false); // Edit mode
 

  // Update profile fields
  const updateStudent = (field, value) => {
    setStudent(previous => ({ ...previous, [field]: value }));
  };

  // Save profile changes
  const saveProfile = () => {
    localStorage.setItem("campuscircle_profile", JSON.stringify(student));
    setIsEditing(false);
    alert("Profile saved successfully!");
  };

  // Update questionnaire answers
  

  // Convert comma-separated text into arrays
  const parseList = value => value.split(",").map(item => item.trim()).filter(Boolean);
if (loading) {
    return (
        <div className="min-h-screen bg-[#171719] text-white flex items-center justify-center">
            Loading profile...
        </div>
    );
}
  return (
    <div className="min-h-screen bg-[#171719] text-white p-5 md:p-8">
      <section className="max-w-6xl mx-auto">

        {/* Back navigation */}
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8">
          <ArrowLeft size={20} /> Back to Network
        </button>

        {/* Profile header */}
        <div className="bg-[#242529] rounded-2xl border border-white/10 overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-purple-900 via-purple-600 to-indigo-900"></div>

          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between gap-5">
              <div className="flex items-center gap-5">
                <div className="w-24 h-24 rounded-full bg-purple-500 border-4 border-[#242529] flex items-center justify-center text-3xl font-bold -mt-16">
                  SS
                </div>

                <div>
                  <h1 className="text-2xl font-bold">{student.name}</h1>
                  <p className="text-gray-400 text-sm">{student.college}</p>
                  <p className="text-gray-400 text-xs mt-1">{student.branch} · {student.year}</p>
                </div>
              </div>

              {/* Edit and save buttons */}
              <div className="flex gap-2 self-start">
                {isEditing ? (
                  <>
                    <button onClick={saveProfile} className="bg-green-500 text-black px-4 py-2 rounded-xl font-semibold flex items-center gap-2">
                      <Save size={16} /> Save
                    </button>
                    <button onClick={() => setIsEditing(false)} className="bg-white/10 px-4 py-2 rounded-xl">
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <button onClick={() => setIsEditing(true)} className="bg-[#B98AFF] text-black px-5 py-2 rounded-xl font-semibold flex items-center gap-2">
                    <Edit size={16} /> Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Editable bio */}
            {isEditing ? (
              <textarea
                value={student.bio}
                onChange={e => updateStudent("bio", e.target.value)}
                className="w-full bg-[#171719] border border-purple-400 rounded-xl p-3 mt-6 outline-none"
                rows="3"
                placeholder="Write your bio..."
              />
            ) : (
              <p className="text-gray-300 mt-6 leading-relaxed">{student.bio}</p>
            )}

            <div className="flex flex-wrap gap-5 text-sm text-gray-400 mt-5">
              <span className="flex items-center gap-2"><MapPin size={16} /> India</span>
              <span className="flex items-center gap-2"><Users size={16} /> {student.connections} Connections</span>
            </div>
          </div>
        </div>

        {/* Profile statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-[#242529] rounded-2xl p-5">
            <Users className="text-purple-400 mb-3" />
            <h2 className="text-2xl font-bold">{student.connections}</h2>
            <p className="text-gray-400 text-sm">Connections</p>
          </div>

          <div className="bg-[#242529] rounded-2xl p-5">
            <Briefcase className="text-pink-400 mb-3" />
            <h2 className="text-2xl font-bold">{student.projects.length}</h2>
            <p className="text-gray-400 text-sm">Projects</p>
          </div>

          <div className="bg-[#242529] rounded-2xl p-5">
            <CalendarDays className="text-green-400 mb-3" />
            <h2 className="text-2xl font-bold">{student.events.length}</h2>
            <p className="text-gray-400 text-sm">Events Attended</p>
          </div>
        </div>

        {/* Skills */}
        <section className="bg-[#242529] rounded-2xl p-6 mt-6">
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <Code className="text-purple-400" /> Skills
          </h2>

          {isEditing && (
            <input
              value={student.skills.join(", ")}
              onChange={e => updateStudent("skills", parseList(e.target.value))}
              placeholder="Python, Java, React..."
              className="w-full bg-[#171719] border border-purple-400 rounded-xl p-3 mb-4 outline-none"
            />
          )}

          <div className="flex flex-wrap gap-3">
            {student.skills.map(skill => (
              <span key={skill} className="bg-purple-500/15 text-purple-300 px-4 py-2 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section className="bg-[#242529] rounded-2xl p-6 mt-6">
          <h2 className="text-xl font-bold mb-5">Interests</h2>

          {isEditing && (
            <input
              value={student.interests.join(", ")}
              onChange={e => updateStudent("interests", parseList(e.target.value))}
              placeholder="AI, Hackathons, Web Development..."
              className="w-full bg-[#171719] border border-purple-400 rounded-xl p-3 mb-4 outline-none"
            />
          )}

          <div className="flex flex-wrap gap-3">
            {student.interests.map(interest => (
              <span key={interest} className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm">
                {interest}
              </span>
            ))}
          </div>
        </section>
          

        {/* Projects */}
        <section className="bg-[#242529] rounded-2xl p-6 mt-6">
          <h2 className="text-xl font-bold mb-5">My Projects</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {student.projects.map(project => (
              <div key={project.name} className="bg-[#171719] rounded-xl p-5 border border-white/5">
                <h3 className="font-semibold">{project.name}</h3>
                <p className="text-gray-400 text-sm mt-2">{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Student Tribe events */}
        <section className="bg-[#242529] rounded-2xl p-6 mt-6 mb-8">
          <h2 className="text-xl font-bold mb-5">Student Tribe Activities</h2>

          {student.events.map(event => (
            <div key={event.name} className="flex items-center gap-4 bg-[#171719] p-4 rounded-xl mb-3">
              <CalendarDays className="text-purple-400" />
              <div>
                <h3 className="font-semibold">{event.name}</h3>
                <p className="text-gray-400 text-xs">{event.date}</p>
              </div>
            </div>
          ))}
        </section>

      </section>
    </div>
  );
}

export default Profile;