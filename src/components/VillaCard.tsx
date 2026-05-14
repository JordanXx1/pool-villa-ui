import { motion } from "framer-motion";

function VillaCard({ villa }: { villa: { image: string; name: string; location: string; price: string; detail: string } }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-white rounded-[30px] overflow-hidden shadow-lg"
    >
      <div className="overflow-hidden">
        <img
          src={villa.image}
          alt={villa.name}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      <div className="p-7">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-blue-600 font-semibold">
            {villa.location}
          </span>

          <span className="font-bold text-blue-700">
            {villa.price}
          </span>
        </div>

        <h2 className="text-2xl font-bold mb-3">
          {villa.name}
        </h2>

        <p className="text-slate-500 mb-6">
          {villa.detail}
        </p>

        <button className="w-full bg-slate-900 hover:bg-black transition text-white py-4 rounded-2xl">
          View Villa
        </button>
      </div>
    </motion.div>
  );
}

export default VillaCard;