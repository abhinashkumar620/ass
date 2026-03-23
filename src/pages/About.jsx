import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen overflow-x-hidden">

      {/* 🔥 HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center relative">

        {/* gradient glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative text-3xl sm:text-5xl md:text-6xl font-bold"
        >
          We Build <span className="text-blue-500">Future SaaS</span> Products
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="relative mt-6 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base"
        >
          Transforming ideas into scalable, high-performance digital products 
          that power businesses globally.
        </motion.p>

      </section>


      {/* 💡 ABOUT GRID (GLASS UI) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Who We Are
          </h2>

          <p className="text-gray-400 mb-4 text-sm sm:text-base">
            We are a team of developers, designers, and innovators building modern SaaS platforms.
            Our focus is on performance, scalability, and user experience.
          </p>

          <p className="text-gray-400 text-sm sm:text-base">
            From startups to enterprises, we help businesses grow digitally.
          </p>
        </motion.div>


        <motion.img
          src="https://plus.unsplash.com/premium_photo-1676637656166-cb7b3a43b81a?w=600&auto=format&fit=crop&q=60"
          alt="AI"
          className="rounded-2xl w-full h-64 sm:h-80 object-cover shadow-lg"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        />

      </section>


      {/* 🚀 STATS (MODERN CARDS) */}
      <section className="py-16 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            { num: "150+", text: "Projects" },
            { num: "100+", text: "Clients" },
            { num: "5+", text: "Years Exp" },
            { num: "24/7", text: "Support" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/5 backdrop-blur-lg p-6 rounded-xl border border-white/10 text-center hover:scale-105 transition"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-blue-500">
                {item.num}
              </h2>
              <p className="text-gray-400 text-sm">{item.text}</p>
            </motion.div>
          ))}

        </div>

      </section>


      {/* 💡 FEATURES */}
      <section className="py-16 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <motion.img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
            alt="team"
            className="rounded-2xl w-full h-64 sm:h-80 object-cover"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Why Choose Us?
            </h2>

            <ul className="space-y-3 text-gray-400 text-sm sm:text-base">
              <li>✔ Scalable SaaS Architecture</li>
              <li>✔ Lightning Fast Performance</li>
              <li>✔ Modern UI/UX Design</li>
              <li>✔ Secure & Reliable Systems</li>
            </ul>
          </motion.div>

        </div>

      </section>


      {/* 👨‍💻 TEAM (MODERN CARD) */}
      <section className="py-16 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-2xl sm:text-3xl font-bold mb-10">
            Our Team
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

            {["Developer", "Designer", "Manager"].map((role, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10"
              >
                <img
                  src={`https://randomuser.me/api/portraits/men/${30 + i}.jpg`}
                  alt=""
                  className="w-20 h-20 rounded-full mx-auto mb-4 border border-white/20"
                />
                <h3 className="font-semibold">{role}</h3>
                <p className="text-gray-400 text-sm">Expert in {role}</p>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

    </div>
  )
}

export default About