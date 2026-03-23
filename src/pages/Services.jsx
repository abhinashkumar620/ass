import React from 'react'
import { motion } from 'framer-motion'
import {
  FaAws,
  FaDocker,
  FaReact,
  FaMobileAlt,
  FaRobot,
  FaShieldAlt
} from 'react-icons/fa'

const Services = () => {

  const services = [
    {
      title: "AWS Cloud",
      desc: "Deploy & scale apps using EC2, S3, Lambda, RDS.",
      icon: <FaAws />
    },
    {
      title: "DevOps",
      desc: "CI/CD pipelines, Docker, Kubernetes automation.",
      icon: <FaDocker />
    },
    {
      title: "Web Development",
      desc: "Modern apps using React, Node.js, MERN stack.",
      icon: <FaReact />
    },
    {
      title: "Mobile Apps",
      desc: "Cross-platform apps with modern frameworks.",
      icon: <FaMobileAlt />
    },
    {
      title: "AI / ML",
      desc: "Smart automation & AI-powered systems.",
      icon: <FaRobot />
    },
    {
      title: "Security",
      desc: "Secure cloud infra with IAM & encryption.",
      icon: <FaShieldAlt />
    }
  ]

  return (
    <div className="bg-gray-950 text-white min-h-screen overflow-x-hidden">

      {/* 🔥 HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold"
        >
          Our <span className="text-blue-500">Services</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-5 text-gray-400 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base"
        >
          End-to-end cloud, DevOps, AI, and development solutions for modern businesses.
        </motion.p>

      </section>


      {/* 🚀 SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">

          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-blue-500 transition"
            >

              {/* ICON */}
              <div className="text-3xl text-blue-400 mb-4 group-hover:scale-110 transition">
                {service.icon}
              </div>

              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {service.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </section>


      {/* ☁️ AWS + DEVOPS */}
      <section className="bg-black/40 py-14 sm:py-16 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              AWS & DevOps Expertise
            </h2>

            <ul className="space-y-3 text-gray-400 text-sm sm:text-base">
              <li>✔ AWS EC2, S3, RDS, Lambda</li>
              <li>✔ Docker & Kubernetes</li>
              <li>✔ CI/CD Pipelines</li>
              <li>✔ Terraform (IaC)</li>
              <li>✔ Monitoring (Grafana)</li>
            </ul>
          </motion.div>

          <motion.img
            src="https://images.unsplash.com/photo-1600267175161-cfaa711b4a81"
            alt="cloud"
            className="rounded-2xl w-full h-60 sm:h-80 object-cover"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          />

        </div>

      </section>


      {/* 💡 FEATURES */}
      <section className="py-14 sm:py-16 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-10">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

            {[
              "Fast Deployment",
              "Secure Systems",
              "Scalable Apps",
              "24/7 Support"
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 p-4 sm:p-5 rounded-xl border border-white/10 text-sm sm:text-base"
              >
                {f}
              </motion.div>
            ))}

          </div>

        </div>

      </section>

    </div>
  )
}

export default Services