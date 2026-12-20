import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, CalendarDays, MapPin, Users,
  Clock, CheckCircle, Sparkles
} from "lucide-react";

function Activities() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Upcoming");
  const [registered, setRegistered] = useState([]);

  // Demo event data
  const events = [
    {
      id: 1,
      name: "AI Innovation Hackathon",
      category: "Technology",
      date: "December 24, 2026",
      time: "9:00 AM",
      location: "KL University",
      attendees: 120,
      description: "Build innovative AI solutions and collaborate with talented students.",
      shared: ["Ananya Sharma", "Rahul Varma"],
      status: "Upcoming"
    },
    {
      id: 2,
      name: "Design Thinking Workshop",
      category: "Workshop",
      date: "December 27, 2026",
      time: "10:00 AM",
      location: "Innovation Lab",
      attendees: 65,
      description: "Learn creative problem-solving and user-centered design.",
      shared: ["Priya Reddy"],
      status: "Upcoming"
    },
    {
      id: 3,
      name: "Web Development Bootcamp",
      category: "Technology",
      date: "December 10, 2026",
      time: "11:00 AM",
      location: "Computer Science Block",
      attendees: 85,
      description: "Explore modern frontend and backend development.",
      shared: ["Ananya Sharma", "Kiran Kumar"],
      status: "Attended"
    },
    {
      id: 4,
      name: "Student Project Exhibition",
      category: "Projects",
      date: "December 5, 2026",
      time: "2:00 PM",
      location: "University Auditorium",
      attendees: 150,
      description: "Showcase projects and discover exciting student innovations.",
      shared: ["Rahul Varma"],
      status: "Attended"
    }
  ];

  const filteredEvents = events.filter(event => event.status === activeTab);

  // Register or cancel registration
  const toggleRegistration = (id) => {
    setRegistered(previous =>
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
          <button onClick={() => navigate("/")} className="p-3 bg-[#242529] rounded-xl">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Activities & Events</h1>
            <p className="text-gray-400 text-sm">Meet people through shared experiences.</p>
          </div>
        </header>

        {/* Summary */}
        <section className="grid sm:grid-cols-3 gap-4 mb-7">
          <div className="bg-[#242529] rounded-2xl p-5 border border-white/5">
            <CalendarDays className="text-purple-400 mb-3" size={24} />
            <p className="text-2xl font-bold">2</p>
            <p className="text-sm text-gray-400">Upcoming Events</p>
          </div>
          <div className="bg-[#242529] rounded-2xl p-5 border border-white/5">
            <CheckCircle className="text-green-400 mb-3" size={24} />
            <p className="text-2xl font-bold">2</p>
            <p className="text-sm text-gray-400">Events Attended</p>
          </div>
          <div className="bg-[#242529] rounded-2xl p-5 border border-white/5">
            <Users className="text-pink-400 mb-3" size={24} />
            <p className="text-2xl font-bold">3</p>
            <p className="text-sm text-gray-400">Shared Connections</p>
          </div>
        </section>

        {/* Shared activity highlight */}
        <section className="bg-gradient-to-r from-purple-600/30 to-pink-500/10 border border-purple-400/20 rounded-2xl p-5 mb-7">
          <div className="flex items-center gap-2 mb-2 text-purple-300">
            <Sparkles size={19} />
            <h2 className="font-semibold">Shared Experiences</h2>
          </div>
          <p className="text-sm text-gray-300">
            You and Ananya Sharma attended the Web Development Bootcamp.
            Reconnect and share what you learned!
          </p>
          <button
            onClick={() => navigate("/chat")}
            className="mt-4 bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-sm"
          >
            Start a Conversation
          </button>
        </section>

        {/* Tabs */}
        <div className="flex gap-3 mb-6">
          {["Upcoming", "Attended"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm ${
                activeTab === tab
                  ? "bg-purple-500 text-white"
                  : "bg-[#242529] text-gray-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Events */}
        <div className="grid md:grid-cols-2 gap-5">
          {filteredEvents.map(event => {
            const isRegistered = registered.includes(event.id);

            return (
              <article key={event.id} className="bg-[#242529] border border-white/5 rounded-2xl p-5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs text-purple-300 bg-purple-500/10 px-3 py-1.5 rounded-full">
                    {event.category}
                  </span>
                  {event.status === "Attended" && (
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <CheckCircle size={14} /> Attended
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold mb-2">{event.name}</h2>
                <p className="text-sm text-gray-400 mb-5">{event.description}</p>

                <div className="space-y-3 text-sm text-gray-400 mb-5">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={16} /> {event.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={16} /> {event.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={16} /> {event.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Users size={16} /> {event.attendees} participants
                  </p>
                </div>

                {/* Shared attendees */}
                <div className="border-t border-white/10 pt-4 mb-4">
                  <p className="text-xs text-gray-500 mb-2">Connections in this event</p>
                  <div className="flex flex-wrap gap-2">
                    {event.shared.map(person => (
                      <span key={person} className="text-xs bg-white/5 px-3 py-1.5 rounded-full">
                        {person}
                      </span>
                    ))}
                  </div>
                </div>

                {event.status === "Upcoming" && (
                  <button
                    onClick={() => toggleRegistration(event.id)}
                    className={`w-full py-3 rounded-xl text-sm font-semibold ${
                      isRegistered
                        ? "bg-white/10 text-gray-300"
                        : "bg-purple-500 hover:bg-purple-600 text-white"
                    }`}
                  >
                    {isRegistered ? "Registered ✓" : "Register for Event"}
                  </button>
                )}
              </article>
            );
          })}
        </div>

      </main>
    </div>
  );
}

export default Activities;