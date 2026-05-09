import { motion } from "framer-motion";

export default function Journey() {
  return (
    <section
      id="journey"
      className="py-28 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6">
            Entrepreneurial Journey
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-8">
            This journey began with observing the rapid growth of Kigali
            and understanding how urbanization affects vulnerable
            communities living in informal settlements.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/journey/kigali-growth.jpeg"
              alt="Urban Kigali"
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>

          {/* RIGHT TIMELINE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold mb-3">
                Research & Discovery
              </h3>

              <p className="text-gray-600 leading-7">
                Conducted research on Rwanda’s urbanization trends,
                informal settlements, and climate-related risks.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold mb-3">
                Problem Validation
              </h3>

              <p className="text-gray-600 leading-7">
                Analyzed statistics showing that around 60% of Kigali’s
                urban population lives in informal settlements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold mb-3">
                Solution Design
              </h3>

              <p className="text-gray-600 leading-7">
                Developed a hybrid urban resilience strategy combining
                green infrastructure, participatory planning,
                and affordable housing.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}