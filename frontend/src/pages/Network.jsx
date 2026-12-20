import { useState } from "react";
import { Users, MessageCircle, CalendarDays, Trophy, Compass, Home, Settings, Search, Bell, Plus, ArrowUpRight, Sparkles, Heart, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ClipboardList } from "lucide-react";
function Network() {
  const navigate = useNavigate();

  const [sentRequests, setSentRequests] = useState([]);

  // Handle connection requests
const handleConnect = (studentName) => {
  setSentRequests((previous) =>
    previous.includes(studentName)
      ? previous.filter((name) => name !== studentName) // Cancel request
      : [...previous, studentName] // Send request
  );
};
  const students = [
    { name: "Ananya Sharma", college: "KL University", interests: "AI / ML · Python", initials: "AS", color: "bg-purple-500" },
    { name: "Rahul Varma", college: "VIT University", interests: "Web Development · Java", initials: "RV", color: "bg-blue-500" },
    { name: "Priya Reddy", college: "SRM University", interests: "UI/UX · Design", initials: "PR", color: "bg-pink-500" }
  ];

  const events = [
    { name: "AI Innovation Hackathon", date: "24 DEC", location: "Hyderabad", type: "Hackathon" },
    { name: "Design Thinking Workshop", date: "28 DEC", location: "Online", type: "Workshop" }
  ];

  return (
    <div className="min-h-screen bg-[#171719] text-white flex">

      {/* Sidebar navigation */}
      <aside className="hidden md:flex w-64 border-r border-white/10 p-6 flex-col">
        <h1 className="text-3xl font-bold text-[#B98AFF] mb-2">st.</h1>
        <p className="text-xs text-gray-400 mb-10">COMMUNITY NETWORK</p>

        <nav className="space-y-3">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-[#B98AFF]/15 text-[#B98AFF]">
            <Home size={19} /> Network
          </button>

          <button onClick={() => navigate("/chat")} className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-400 hover:bg-white/5">
            <MessageCircle size={19} /> Messages
          </button>

          <button
  onClick={() => navigate("/discover")}
  className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-400 hover:bg-white/5"
>
  <Compass size={19} /> Discover
</button>

          <button onClick={() => navigate("/communities")} className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-400 hover:bg-white/5">
  <Users size={19} /> Communities
</button>

          <button onClick={() => navigate("/activities")} className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-400 hover:bg-white/5">
  <CalendarDays size={19} /> Activities
</button>

          <button onClick={() => navigate("/rewards")} className="flex items-center gap-3 w-full p-3 rounded-xl text-gray-400 hover:bg-white/5">
  <Trophy size={19} /> Rewards
</button>

<button
  onClick={() => navigate("/questionnaire")}
  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/10 hover:text-white"
>
  <ClipboardList size={20} />
  <span>Questionnaire</span>
</button>
        </nav>

        <div className="mt-auto border-t border-white/10 pt-5">
          <button className="flex items-center gap-3 text-gray-400 p-3">
            <Settings size={19} /> Settings
          </button>
        </div>
      </aside>

      {/* Main dashboard */}
      <main className="flex-1 p-5 md:p-8 max-w-7xl mx-auto">

        {/* Header */}
        <header className="flex justify-between items-center mb-9">
          <div>
            <p className="text-gray-400 text-sm">Sunday, December 20</p>
            <h2 className="text-2xl md:text-3xl font-bold mt-1">Your Network ✨</h2>
            <p className="text-gray-400 text-sm mt-2">Find your people. Build meaningful connections.</p>
          </div>

          <div className="flex gap-3 items-center">
            <button className="p-3 bg-[#242529] rounded-xl"><Search size={19}/></button>
            <button className="p-3 bg-[#242529] rounded-xl"><Bell size={19}/></button>
<button
  onClick={() => navigate("/profile")}
  className="w-11 h-11 rounded-full bg-purple-500 flex items-center justify-center font-bold hover:ring-2 hover:ring-purple-300"
>
  S
</button>          </div>
        </header>

        {/* Statistics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Connections", value: "128", icon: Users, color: "text-[#B98AFF]" },
            { label: "Communities", value: "08", icon: Heart, color: "text-pink-400" },
            { label: "Events Attended", value: "12", icon: CalendarDays, color: "text-[#7DD9C7]" },
            { label: "Reward Points", value: "850", icon: Trophy, color: "text-[#E9C56B]" }
          ].map((item) => (
            <div key={item.label} className="bg-[#242529] border border-white/5 rounded-2xl p-5">
              <item.icon className={`${item.color} mb-4`} size={23}/>
              <h3 className="text-2xl font-bold">{item.value}</h3>
              <p className="text-gray-400 text-sm mt-1">{item.label}</p>
            </div>
          ))}
        </section>

        {/* Daily interaction card */}
        <section className="bg-gradient-to-r from-[#392653] to-[#242529] border border-purple-400/20 rounded-2xl p-6 mb-9 flex flex-col md:flex-row justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-[#E9C56B] text-sm mb-3">
              <Sparkles size={18}/> DAILY CONNECTION CHALLENGE
            </div>
            <h3 className="text-xl font-bold">Make one meaningful connection today!</h3>
            <p className="text-gray-300 text-sm mt-2">Discover someone who shares your interests.</p>
          </div>

          <button className="bg-[#B98AFF] text-black font-semibold px-6 py-3 rounded-xl flex items-center gap-2 self-start">
            Explore People <ArrowUpRight size={18}/>
          </button>
        </section>

        {/* Student recommendations */}
        <section className="mb-10">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="text-xl font-bold">People you may know</h3>
              <p className="text-gray-400 text-sm mt-1">Students with interests similar to yours</p>
            </div>
            <button className="text-[#B98AFF] text-sm">View all →</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.map((student) => (
              <div key={student.name} className="bg-[#242529] border border-white/5 rounded-2xl p-5">

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full ${student.color} flex items-center justify-center font-bold`}>
                    {student.initials}
                  </div>

                  <div>
                    <h4 className="font-semibold">{student.name}</h4>
                    <p className="text-gray-400 text-xs">{student.college}</p>
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-5">{student.interests}</p>

                <div className="flex gap-2">
  <button
    onClick={() => handleConnect(student.name)}
    className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
      sentRequests.includes(student.name)
        ? "bg-green-600 text-white"
        : "bg-[#B98AFF] text-black"
    }`}
  >
    {sentRequests.includes(student.name)
      ? "Cancel Request"
      : <><Plus size={15} className="inline mr-1"/> Connect</>}
  </button>

  <button
    onClick={() => navigate("/chat")}
    className="p-2 bg-white/5 rounded-lg text-gray-300"
  >
    <MessageCircle size={18}/>
  </button>
</div>

              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Student Tribe events */}
        <section className="mb-10">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="text-xl font-bold">Upcoming st. Events</h3>
              <p className="text-gray-400 text-sm mt-1">Experiences worth sharing</p>
            </div>
            <button className="text-[#B98AFF] text-sm">View all →</button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {events.map((event) => (
              <div key={event.name} className="bg-[#242529] rounded-2xl border border-white/5 p-5 flex gap-4">

                <div className="bg-[#B98AFF]/15 text-[#B98AFF] rounded-xl p-4 text-center min-w-16">
                  <CalendarDays size={22} className="mx-auto mb-2"/>
                  <span className="text-xs font-bold">{event.date}</span>
                </div>

                <div className="flex-1">
                  <span className="text-xs text-[#7DD9C7]">{event.type}</span>
                  <h4 className="font-semibold mt-1">{event.name}</h4>
                  <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
                    <MapPin size={13}/> {event.location}
                  </p>
                </div>

                <ArrowUpRight className="text-gray-400" size={19}/>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default Network;