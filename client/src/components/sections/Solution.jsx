import { motion } from "framer-motion";
export default function Solution() {
  return (
    <section
      id="solution"
      className="py-28 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6">
            Our Solution
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            A hybrid, inclusive, and climate-resilient
            urban development strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4">
              Green Infrastructure
            </h3>

            <p className="text-gray-600">
              Wetland restoration, drainage systems,
              and climate adaptation measures.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4">
              Community Planning
            </h3>

            <p className="text-gray-600">
              Participatory planning with residents
              and local leaders.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4">
              Affordable Housing
            </h3>

            <p className="text-gray-600">
              Secure tenure and accessible housing
              for vulnerable communities.
            </p>
          </div>

        </div>

      </div>
      {/* INFRASTRUCTURE IMAGE */}

<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="mt-20"
>
  <img
    src="/images/solution/green-wall.jpeg"
    alt="Green Infrastructure"
    className="rounded-3xl shadow-2xl w-full h-150 object-cover"
  />
</motion.div>
    </section>
  );
}