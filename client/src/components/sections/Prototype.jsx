import { motion } from "framer-motion";

export default function Prototype() {
  return (
    <section
      id="prototype"
      className="py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6">
            Prototype & Vision
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-8">
            Our prototype demonstrates how informal settlements can
            evolve into resilient and sustainable urban communities.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/prototype/green-infra.jpeg"
              alt="Prototype"
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >

            <div className="border-l-4 border-black pl-6">
              <h3 className="text-2xl font-bold mb-3">
                Smart Drainage Systems
              </h3>

              <p className="text-gray-600 leading-7">
                Flood-resistant drainage infrastructure integrated
                with natural water channels and wetlands.
              </p>
            </div>

            <div className="border-l-4 border-black pl-6">
              <h3 className="text-2xl font-bold mb-3">
                Sustainable Housing
              </h3>

              <p className="text-gray-600 leading-7">
                Affordable and climate-resilient housing models
                designed for vulnerable communities.
              </p>
            </div>

            <div className="border-l-4 border-black pl-6">
              <h3 className="text-2xl font-bold mb-3">
                Community Green Spaces
              </h3>

              <p className="text-gray-600 leading-7">
                Public parks and restored wetlands that improve
                environmental sustainability and social well-being.
              </p>
            </div>

          </motion.div>

        </div>

        {/* MILESTONES */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mt-24 grid md:grid-cols-3 gap-8"
        >

          <div className="bg-gray-100 p-8 rounded-3xl">
            <h3 className="text-4xl font-bold mb-4">
              01
            </h3>

            <p className="text-gray-600">
              Urbanization problem researched and validated.
            </p>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl">
            <h3 className="text-4xl font-bold mb-4">
              02
            </h3>

            <p className="text-gray-600">
              Community-centered solution framework developed.
            </p>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl">
            <h3 className="text-4xl font-bold mb-4">
              03
            </h3>

            <p className="text-gray-600">
              Conceptual prototype and implementation vision created.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}