import { problemContent } from "../../data/content";
import { motion } from "framer-motion";

export default function Problem() {
  return (
    <section
      id="problem"
      className="py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img
              src="/images/problem/informal-settlement.jpg"
              alt="Informal Settlement"
              className="rounded-3xl shadow-xl"
            />
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-5xl font-bold mb-8">
              {problemContent.title}
            </h2>

            <p className="text-lg text-gray-600 leading-8 mb-10">
              {problemContent.description}
            </p>

            <div className="grid grid-cols-3 gap-6">

              {problemContent.stats.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-6 rounded-2xl text-center"
                >
                  <h3 className="text-4xl font-bold mb-2">
                    {item.number}
                  </h3>

                  <p className="text-gray-600 text-sm">
                    {item.text}
                  </p>
                </div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}