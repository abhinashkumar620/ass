import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white border-t border-white/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {/* 🔥 Logo + About */}
          <div>
            <h2 className="text-xl font-bold text-blue-500">AdYodha</h2>
            <p className="mt-4 text-gray-400 text-sm">
              We build modern SaaS products, scalable apps, and cloud solutions 
              for businesses worldwide.
            </p>
          </div>

          {/* 📌 Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Services</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* 🚀 Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>AWS Cloud</li>
              <li>DevOps</li>
              <li>Web Development</li>
              <li>AI / ML</li>
            </ul>
          </div>

          {/* 📩 Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Subscribe</h3>
            <p className="text-gray-400 text-sm mb-3">
              Get latest updates & news.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full p-2 rounded-l-lg bg-white/10 border border-white/20 text-sm focus:outline-none"
              />
              <button className="bg-blue-500 px-4 rounded-r-lg hover:bg-blue-600">
                Go
              </button>
            </div>
          </div>

        </div>


        {/* 🔻 Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">
            © 2026 AdYodha. All rights reserved.
          </p>

          {/* 🌐 Social Icons */}
          <div className="flex gap-4 text-gray-400">

            <FaFacebookF className="cursor-pointer hover:text-blue-500" />
            <FaTwitter className="cursor-pointer hover:text-blue-400" />
            <FaLinkedinIn className="cursor-pointer hover:text-blue-600" />
            <FaGithub className="cursor-pointer hover:text-white" />

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer