export default function MatchCard() {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl shadow-xl p-6 hover:scale-105 transition-all duration-300">

      <div className="flex justify-between items-center mb-5">

        <div>

          <h2 className="text-2xl font-bold">
            Football Match
          </h2>

          <p className="text-gray-400 mt-1">
            Baner, Pune
          </p>

        </div>

        <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
          Live
        </span>

      </div>

      <div className="space-y-3">

        <p className="text-gray-300">
          🕒 Today • 7:00 PM
        </p>

        <p className="text-gray-300">
          👥 6/10 Players Joined
        </p>

        <p className="text-gray-300">
          ⚡ Intermediate Level
        </p>

      </div>

      <button className="mt-6 w-full bg-gradient-to-r from-cyan-500 to-blue-500 py-3 rounded-2xl font-semibold hover:scale-105 transition-all">

        Join Match

      </button>

    </div>
  );
}