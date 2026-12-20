import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Coins, Users, CalendarDays,
  Gift, Flame, CheckCircle, Sparkles, Trophy
} from "lucide-react";

function Rewards() {
  const navigate = useNavigate();

  // Demo reward data
  // Load reward data from localStorage
const [totalCoins, setTotalCoins] = useState(() =>
  Number(localStorage.getItem("campuscircle_coins") ?? 785)
);
const [connections, setConnections] = useState(() =>
  Number(localStorage.getItem("campuscircle_connections") ?? 128)
);
const [activities, setActivities] = useState(() =>
  Number(localStorage.getItem("campuscircle_activities") ?? 12)
);
const [sharedActivities, setSharedActivities] = useState(() =>
  Number(localStorage.getItem("campuscircle_shared_activities") ?? 3)
);
const [freeEventsUsed, setFreeEventsUsed] = useState(() =>
  Number(localStorage.getItem("campuscircle_free_events_used") ?? 0)
);

  // Check whether today's reward was already claimed
  const today = new Date().toDateString();
  const [dailyClaimed, setDailyClaimed] = useState(
    localStorage.getItem("campuscircle_daily_reward") === today
  );

  // Calculate free event rewards
  const freeEventsEarned = Math.floor(totalCoins / 500);
  const availableRewards = freeEventsEarned - freeEventsUsed;
  const remainingCoins = totalCoins % 500;

  // Claim daily interaction reward
 // Award 5 coins only once per day
const claimDailyReward = () => {
  if (dailyClaimed) return;

  addCoins(5); // Add 5 coins
  localStorage.setItem("campuscircle_daily_reward", today); // Save claim date
  setDailyClaimed(true); // Disable the claim button
  alert("Congratulations! You earned 5 coins! 🪙");
};

  // Redeem a free event
  // Redeem and save a free event
const redeemEvent = () => {
  if (availableRewards <= 0) return;

  setFreeEventsUsed(previous => {
    const updated = previous + 1;
    localStorage.setItem("campuscircle_free_events_used", updated);
    return updated;
  });

  alert("Your free event reward has been redeemed! 🎉");
};

  // Update shared activities for frontend demonstration
 // Update and save shared activity progress
const addSharedActivity = () => {
  setSharedActivities(previous => {
    const updated = Math.min(previous + 1, 5);
    localStorage.setItem("campuscircle_shared_activities", updated);
    return updated;
  });
};

  const sharedRewardUnlocked = sharedActivities >= 5;
  // Award 5 coins for a new connection
const addConnection = () => {
  setConnections(previous => {
    const updated = previous + 1;
    localStorage.setItem("campuscircle_connections", updated);
    return updated;
  });
  addCoins(5);
  alert("New connection! You earned 5 coins! 🪙");
};

// Award 10 coins for attending an activity
const addActivity = () => {
  setActivities(previous => {
    const updated = previous + 1;
    localStorage.setItem("campuscircle_activities", updated);
    return updated;
  });
  addCoins(10);
  alert("Activity completed! You earned 10 coins! 🪙");
};
// Add coins and save the updated balance
const addCoins = (amount) => {
  setTotalCoins(previous => {
    const updated = previous + amount;
    localStorage.setItem("campuscircle_coins", updated);
    return updated;
  });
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
            <h1 className="text-2xl font-bold">Rewards & Streaks</h1>
            <p className="text-gray-400 text-sm">
              Connect, participate and earn rewards!
            </p>
          </div>
        </header>

        {/* Total Coins */}
        <section className="bg-gradient-to-r from-purple-600/40 to-yellow-500/20 border border-purple-400/20 rounded-2xl p-7 mb-7">
          <div className="flex items-center gap-3 mb-3">
            <Coins size={30} className="text-yellow-300" />
            <p className="text-gray-300">Total Coins Earned</p>
          </div>

          <h2 className="text-5xl font-bold text-yellow-300">
            {totalCoins}
          </h2>

          <p className="text-sm text-gray-300 mt-3">
            Keep participating to unlock more free events!
          </p>
        </section>

        {/* Reward earning cards */}
        <h2 className="text-xl font-bold mb-4">Earn Coins</h2>

        <section className="grid sm:grid-cols-3 gap-5 mb-8">

          {/* Daily Interaction */}
          <div className="bg-[#242529] border border-white/5 rounded-2xl p-5">
            <div className="flex justify-between mb-4">
              <Flame size={26} className="text-orange-400" />
              <span className="text-yellow-300 font-bold">+5 coins</span>
            </div>

            <h3 className="font-semibold">Daily Interaction</h3>
            <p className="text-sm text-gray-400 mt-2 mb-5">
              Complete one meaningful interaction each day.
            </p>

            <button
              onClick={claimDailyReward}
              disabled={dailyClaimed}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold ${
                dailyClaimed
                  ? "bg-green-500/20 text-green-300"
                  : "bg-purple-500 hover:bg-purple-600"
              }`}
            >
              {dailyClaimed ? "Claimed ✓" : "Claim 5 Coins"}
            </button>
          </div>

          {/* Connections */}
          <div className="bg-[#242529] border border-white/5 rounded-2xl p-5">
            <div className="flex justify-between mb-4">
              <Users size={26} className="text-blue-400" />
              <span className="text-yellow-300 font-bold">+5 coins</span>
            </div>

            <h3 className="font-semibold">New Connections</h3>
            <p className="text-sm text-gray-400 mt-2">
              Earn 5 coins for every new connection.
            </p>

            <p className="text-2xl font-bold mt-5">{connections}</p>
            <p className="text-xs text-gray-500">Total connections</p>
            <button
  onClick={addConnection}
  className="mt-4 w-full bg-blue-500/20 text-blue-300 py-2 rounded-lg text-sm"
>
  + Add Demo Connection
</button>
          </div>

          {/* Activities */}
          <div className="bg-[#242529] border border-white/5 rounded-2xl p-5">
            <div className="flex justify-between mb-4">
              <CalendarDays size={26} className="text-green-400" />
              <span className="text-yellow-300 font-bold">+10 coins</span>
            </div>

            <h3 className="font-semibold">Activities Attended</h3>
            <p className="text-sm text-gray-400 mt-2">
              Earn 10 coins for every activity attended.
            </p>

            <p className="text-2xl font-bold mt-5">{activities}</p>
            <p className="text-xs text-gray-500">Activities attended</p>
            <button
  onClick={addActivity}
  className="mt-4 w-full bg-green-500/20 text-green-300 py-2 rounded-lg text-sm"
>
  + Add Demo Activity
</button>
          </div>
        </section>

        {/* 500 Coin Reward */}
        <section className="bg-[#242529] border border-yellow-400/20 rounded-2xl p-6 mb-7">
          <div className="flex items-center gap-3 mb-4">
            <Gift size={27} className="text-yellow-300" />
            <h2 className="text-xl font-bold">Free Event Reward</h2>
          </div>

          <p className="text-gray-400 text-sm mb-5">
            Every time you earn 500 coins, unlock one free event!
          </p>

          <div className="flex justify-between text-sm mb-2">
            <span>Progress towards next reward</span>
            <span className="text-yellow-300 font-semibold">
              {remainingCoins}/500 coins
            </span>
          </div>

          <div className="w-full bg-white/10 rounded-full h-3 mb-5">
            <div
              className="bg-yellow-400 h-3 rounded-full"
              style={{ width: `${(remainingCoins / 500) * 100}%` }}
            />
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="text-2xl font-bold text-yellow-300">
                {availableRewards}
              </p>
              <p className="text-xs text-gray-400">Free events available</p>
            </div>

            <button
              onClick={redeemEvent}
              disabled={availableRewards <= 0}
              className={`px-5 py-3 rounded-xl text-sm font-semibold ${
                availableRewards > 0
                  ? "bg-yellow-400 text-black hover:bg-yellow-300"
                  : "bg-white/10 text-gray-500"
              }`}
            >
              {availableRewards > 0 ? "Redeem Free Event" : "Keep Earning"}
            </button>
          </div>
        </section>

        {/* Shared Activities Reward */}
        <section className="bg-gradient-to-r from-pink-500/15 to-purple-500/15 border border-pink-400/20 rounded-2xl p-6 mb-7">
          <div className="flex items-center gap-3 mb-3">
            <Users size={27} className="text-pink-400" />
            <h2 className="text-xl font-bold">Together is Better!</h2>
          </div>

          <p className="text-sm text-gray-300 mb-5">
            When two students attend 5 activities together, both unlock
            their next event for free.
          </p>

          <div className="flex justify-between text-sm mb-2">
            <span>Shared activities</span>
            <span className="text-pink-300 font-bold">
              {sharedActivities}/5
            </span>
          </div>

          <div className="w-full bg-white/10 rounded-full h-3 mb-5">
            <div
              className="bg-pink-400 h-3 rounded-full"
              style={{ width: `${(sharedActivities / 5) * 100}%` }}
            />
          </div>

          {sharedRewardUnlocked ? (
            <div className="bg-green-500/10 text-green-300 rounded-xl p-4 flex items-center gap-2">
              <CheckCircle size={20} />
              Shared reward unlocked! Both students get a free event.
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-400 mb-3">
                {5 - sharedActivities} more shared activities to unlock the reward.
              </p>
              <button
                onClick={addSharedActivity}
                className="text-xs bg-pink-500/20 text-pink-300 px-4 py-2 rounded-lg"
              >
                Demo: Add Shared Activity
              </button>
            </div>
          )}
        </section>

        {/* Reward Rules */}
        <section className="bg-[#242529] rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={22} className="text-yellow-300" />
            <h2 className="font-bold text-lg">Reward Rules</h2>
          </div>

          <div className="space-y-3 text-sm text-gray-300">
            <p>🪙 Daily meaningful interaction = 5 coins</p>
            <p>👥 Each new connection = 5 coins</p>
            <p>📅 Each activity attended = 10 coins</p>
            <p>🎁 Every 500 coins = 1 free event</p>
            <p>🤝 5 activities attended together = 1 free event for each student</p>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Rewards;