import { motion } from "framer-motion";
import { heroContent } from "../../data/content";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gray-100 flex items-center">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-6xl font-bold leading-tight mb-6">
            {heroContent.title}
          </h1>

          <p className="text-2xl text-gray-600 mb-6">
            {heroContent.tagline}
          </p>

          <p className="text-lg text-gray-500 leading-8 mb-8">
            {heroContent.description}
          </p>

          <button className="bg-black text-white px-8 py-4 rounded-2xl w-fit hover:scale-105 transition">
            Explore Journey
          </button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/images/hero/city.jpeg"
            alt="Kigali Skyline"
            className="rounded-3xl shadow-2xl object-cover h-full"
          />
        </motion.div>

      </div>
    </section>
  );
}