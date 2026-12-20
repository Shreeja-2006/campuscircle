import { BrowserRouter, Routes, Route } from "react-router-dom";
import Network from "./pages/Network.jsx";
import Chat from "./pages/Chat.jsx";
import Profile from "./pages/Profile.jsx";
import Communities from "./pages/Communities.jsx"; // Import Communities page
import Activities from "./pages/Activities.jsx";
import Rewards from "./pages/Rewards.jsx";
import Discover from "./pages/Discover.jsx";
import Questionnaire from "./pages/Questionnaire.jsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Network />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/questionnaire" element={<Questionnaire />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;