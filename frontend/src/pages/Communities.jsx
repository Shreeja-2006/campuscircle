import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Search, Users, Code, Brain,
  Palette, Briefcase, Plus, MessageCircle
} from "lucide-react";

function Communities() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [joined, setJoined] = useState([]);

  // Sample community data
  const communities = [
    { id: 1, name: "AI & Machine Learning", category: "Technology", members: 245, description: "Explore AI, ML, deep learning and real-world projects.", icon: Brain, color: "purple" },
    { id: 2, name: "Web Development", category: "Technology", members: 189, description: "Learn frontend, backend and full-stack development.", icon: Code, color: "blue" },
    { id: 3, name: "UI/UX Designers", category: "Design", members: 124, description: "Share designs, get feedback and collaborate on creative ideas.", icon: Palette, color: "pink" },
    { id: 4, name: "Startup & Entrepreneurship", category: "Career", members: 156, description: "Connect with aspiring founders and build innovative ideas.", icon: Briefcase, color: "green" },
    { id: 5, name: "Competitive Programming", category: "Technology", members: 210, description: "Practice coding problems and prepare for placements.", icon: Code, color: "orange" },
    { id: 6, name: "Project Collaborators", category: "Projects", members: 98, description: "Find teammates and turn your project ideas into reality.", icon: Users, color: "cyan" }
  ];

  const categories = ["All", "Technology", "Design", "Career", "Projects"];

  // Filter communities by category and search
  const filteredCommunities = communities.filter(community =>
    (activeCategory === "All" || community.category === activeCategory) &&
    community.name.toLowerCase().includes(search.toLowerCase())
  );

  // Join or leave a community
  const toggleJoin = (id) => {
    setJoined(previous =>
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
            <h1 className="text-2xl font-bold">Communities</h1>
            <p className="text-gray-400 text-sm">Find your people. Share your interests. Grow together.</p>
          </div>
        </header>

        {/* Introduction */}
        <section className="bg-gradient-to-r from-purple-600/30 to-pink-500/10 border border-purple-400/20 rounded-2xl p-6 mb-7">
          <h2 className="text-xl font-bold mb-2">Find your community ✨</h2>
          <p className="text-gray-300 text-sm">
            Connect with students who share your interests, exchange ideas and collaborate on projects.
          </p>
          <div className="flex gap-6 mt-5 text-sm">
            <div>
              <p className="text-2xl font-bold">{communities.length}</p>
              <p className="text-gray-400">Communities</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{joined.length}</p>
              <p className="text-gray-400">Joined</p>
            </div>
          </div>
        </section>

        {/* Search */}
        <div className="relative mb-5">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={19} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search communities..."
            className="w-full bg-[#242529] border border-white/10 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-purple-400"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-7">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm ${
                activeCategory === category
                  ? "bg-purple-500 text-white"
                  : "bg-[#242529] text-gray-400 hover:bg-purple-500/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Community cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCommunities.map(community => {
            const Icon = community.icon;
            const isJoined = joined.includes(community.id);

            return (
              <div key={community.id} className="bg-[#242529] border border-white/5 rounded-2xl p-5 hover:border-purple-400/40 transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <span className="text-xs bg-white/5 text-gray-400 px-3 py-1 rounded-full">
                    {community.category}
                  </span>
                </div>

                <h3 className="font-bold text-lg mb-2">{community.name}</h3>
                <p className="text-sm text-gray-400 min-h-[60px]">
                  {community.description}
                </p>

                <div className="flex items-center gap-2 text-gray-400 text-xs mt-4 mb-5">
                  <Users size={15} />
                  {community.members + (isJoined ? 1 : 0)} members
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleJoin(community.id)}
                    className={`flex-1 rounded-xl py-2.5 text-sm font-semibold ${
                      isJoined
                        ? "bg-white/10 text-gray-300"
                        : "bg-purple-500 text-white hover:bg-purple-600"
                    }`}
                  >
                    {isJoined ? "Joined ✓" : "Join Community"}
                  </button>
                  <button
                    onClick={() => alert("Community discussions will be available soon!")}
                    className="p-3 bg-white/5 rounded-xl hover:bg-purple-500/20"
                    title="View discussions"
                  >
                    <MessageCircle size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredCommunities.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <Users size={35} className="mx-auto mb-3" />
            <p>No communities found.</p>
          </div>
        )}

      </main>
    </div>
  );
}

export default Communities;