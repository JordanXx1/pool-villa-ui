import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
        className="absolute w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-8 text-white">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-300 mb-4 tracking-[5px]"
          >
            LUXURY POOL VILLA
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold leading-tight mb-6"
          >
            Escape
            <br />
            The Ordinary
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl text-slate-200 text-lg mb-10"
          >
            Experience premium luxury villas with
            breathtaking views and private pools.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 p-5 rounded-3xl flex flex-col md:flex-row gap-4 max-w-5xl"
          >
            <input
              type="text"
              placeholder="Destination"
              className="flex-1 bg-white/20 border border-white/20 px-5 py-4 rounded-2xl outline-none"
            />

            <input
              type="date"
              className="bg-white/20 border border-white/20 px-5 py-4 rounded-2xl outline-none"
            />

            <button className="bg-blue-600 hover:bg-blue-700 transition px-10 rounded-2xl font-semibold">
              Search
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;