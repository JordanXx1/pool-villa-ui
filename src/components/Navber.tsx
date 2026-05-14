import { useState } from "react";
import { motion } from "framer-motion";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/70 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-blue-700">
          VillaStay
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <a href="#">Home</a>
          <a href="#">Villas</a>
          <a href="#">Gallery</a>
          <a href="#">Contact</a>

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-full">
            Booking
          </button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white p-6 flex flex-col gap-5 shadow-xl"
        >
          <a href="#">Home</a>
          <a href="#">Villas</a>
          <a href="#">Gallery</a>
          <a href="#">Contact</a>

          <button className="bg-blue-600 text-white py-3 rounded-xl">
            Booking
          </button>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;