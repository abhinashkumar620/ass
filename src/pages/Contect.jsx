import React, { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'

const Contect = () => {

  const API = import.meta.env.VITE_API_URL

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [loading, setLoading] = useState(false)

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      const res = await axios.post(
        `${API}/api/contact`,
        formData
      )

      console.log("Response:", res.data)

      alert("✅ Message Sent Successfully")

      // reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      })

    } catch (error) {
      console.log(error)
      alert("❌ Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gray-950 text-white min-h-screen overflow-x-hidden">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-bold"
        >
          Contact <span className="text-blue-500">Us</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-5 text-gray-400 max-w-xl mx-auto"
        >
          Have a project or idea? Let’s talk and build something amazing.
        </motion.p>

      </section>

      {/* FORM */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl p-6 sm:p-10 rounded-2xl border border-white/10 space-y-6"
        >

          {/* Name */}
          <div>
            <label className="block mb-2 text-sm text-gray-300">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-transparent border border-white/20 focus:outline-none focus:border-blue-500 text-sm"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-transparent border border-white/20 focus:outline-none focus:border-blue-500 text-sm"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 text-sm text-gray-300">Message</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full p-3 rounded-lg bg-transparent border border-white/20 focus:outline-none focus:border-blue-500 text-sm"
              required
            ></textarea>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>

        </motion.form>

      </section>

    </div>
  )
}

export default Contect