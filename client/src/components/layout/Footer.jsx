import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid md:grid-cols-3 gap-16"
        >

          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Urban Kigali
            </h2>

            <p className="text-gray-400 leading-8">
              Building climate-resilient and inclusive
              urban communities through sustainable
              innovation and participatory planning.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Navigation
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">

              <a href="#journey">Journey</a>

              <a href="#problem">Problem</a>

              <a href="#solution">Solution</a>

              <a href="#prototype">Prototype</a>

              <a href="#reflection">Reflection</a>

            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Vision 2050
            </h3>

            <p className="text-gray-400 leading-8">
              Supporting Rwanda’s sustainable urbanization
              goals through innovative and resilient city planning.
            </p>
          </div>

        </motion.div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
          © 2026 Urban Kigali Initiative. All rights reserved.
        </div>

      </div>
    </footer>
  );
}