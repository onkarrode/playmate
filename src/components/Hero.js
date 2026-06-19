import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full top-10 left-10"></div>

      <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center z-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">

            Find Your

            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Perfect Sports Partner
            </span>

          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-xl">
            Join matches, connect with nearby players,
            create teams and build your sports community.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">

            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 rounded-full font-semibold shadow-glow hover:scale-105 transition-all">
              Explore Matches
            </button>

            <button className="border border-white/20 px-8 py-4 rounded-full backdrop-blur-lg hover:bg-white/10 transition-all">
              Create Match
            </button>

          </div>
        </motion.div>

        {/* RIGHT SIDE CARDS */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-5"
        >

          {/* CARD 1 */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 transition-all">

            <div className="flex justify-between items-center mb-4">

              <h3 className="text-xl font-bold">
                Football Match
              </h3>

              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                Live
              </span>

            </div>

            <p className="text-gray-400">
              Baner, Pune
            </p>

            <p className="text-gray-400 mt-2">
              8 Players Joined
            </p>

            <button className="mt-5 w-full bg-gradient-to-r from-cyan-500 to-blue-500 py-3 rounded-2xl font-semibold">
              Join Match
            </button>

          </div>

          {/* CARD 2 */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 transition-all">

            <div className="flex justify-between items-center mb-4">

              <h3 className="text-xl font-bold">
                Cricket Team
              </h3>

              <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                Trending
              </span>

            </div>

            <p className="text-gray-400">
              Hinjewadi
            </p>

            <p className="text-gray-400 mt-2">
              Searching for 3 players
            </p>

            <button className="mt-5 w-full bg-gradient-to-r from-cyan-500 to-blue-500 py-3 rounded-2xl font-semibold">
              View Team
            </button>

          </div>

        </motion.div>
      </div>
    </div>
  );
}