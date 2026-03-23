import React from 'react'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen overflow-x-hidden">

      {/* 🔥 HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight"
        >
          Build Your Digital Future <br />
          <span className="text-blue-500">With AdYodha</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-gray-400 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base"
        >
          We create powerful SaaS products, web apps, and AI solutions 
          to scale your business faster.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button className="px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition">
            Get Started
          </button>
          <button className="px-6 py-3 border border-white/30 rounded-lg hover:bg-white/10 transition">
            Learn More
          </button>
        </motion.div>

      </section>


      {/* 🚀 SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-12">
          Our Services
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">

          {["Web Development", "Mobile Apps", "AI Solutions"].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/10 backdrop-blur-lg p-5 sm:p-6 rounded-xl border border-white/20 hover:scale-105 transition"
            >
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{s}</h3>
              <p className="text-gray-400 text-sm">
                High-quality {s.toLowerCase()} solutions for your business.
              </p>
            </motion.div>
          ))}

        </div>
      </section>


      {/* 📊 STATS (FIXED + BETTER ANIMATION) */}
      <section className="bg-black/40 py-12 sm:py-16">

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-6">

          {[
            { num: "150+", text: "Projects" },
            { num: "100+", text: "Clients" },
            { num: "5+", text: "Years Exp" },
            { num: "24/7", text: "Support" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-4"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-blue-500">
                {item.num}
              </h2>
              <p className="text-gray-400 text-sm">{item.text}</p>
            </motion.div>
          ))}

        </div>
      </section>


      {/* 💡 FEATURES (IMAGE FIXED) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Why Choose Us?
            </h2>

            <ul className="space-y-3 text-gray-400 text-sm sm:text-base">
              <li>✔ Fast Delivery</li>
              <li>✔ Modern UI/UX</li>
              <li>✔ Scalable Architecture</li>
              <li>✔ Affordable Pricing</li>
            </ul>
          </motion.div>

          <motion.img
            src="https://plus.unsplash.com/premium_photo-1676637656166-cb7b3a43b81a?w=600&auto=format&fit=crop&q=60"
            alt="AI"
            className="rounded-xl w-full h-64 sm:h-80 object-cover"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          />

        </div>
      </section>

    </div>
  )
}

export default Home