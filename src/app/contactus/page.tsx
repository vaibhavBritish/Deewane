"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import React from "react"

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-black via-[#1a0f07] to-[#0a0604] text-gray-200 flex flex-col items-center justify-center px-6 py-32">
 
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-semibold  mb-4 text-center"
      >
        Contact <span className="text-white">Us</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg text-gray-200 text-center max-w-2xl mb-10"
      >
        Whether you want to make a reservation, plan an event, or simply say hello,
        we’re here to help make your Deewane experience unforgettable.
      </motion.p>

     
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="w-full max-w-5xl bg-[#0f0a06]/80 backdrop-blur-md rounded-3xl shadow-[0_0_20px_rgba(255,215,0,0.1)] grid md:grid-cols-2 gap-10 p-10 border border-[#facc15]/20"
      >
      
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-2xl font-semibold ">
            Get in Touch
          </h2>
          <p className="text-gray-400">
            Reach out to us directly through the details below or send us a message —
            our team will respond as soon as possible.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="text-yellow-500" />
              <span>contact@deewane.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-yellow-500" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-yellow-500" />
              <span>Toronto, Canada</span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="p-3 w-full rounded-xl bg-transparent border border-[#facc15]/30 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 outline-none transition"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="p-3 w-full rounded-xl bg-transparent border border-[#facc15]/30 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 outline-none transition"
            />
          </div>
          <input
            type="email"
            placeholder="Email Address"
            className="p-3 w-full rounded-xl bg-transparent border border-[#facc15]/30 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 outline-none transition"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="p-3 w-full rounded-xl bg-transparent border border-[#facc15]/30 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 outline-none transition"
          />
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(250,204,21,0.4)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full py-3 rounded-xl bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition-all duration-300 shadow-md"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}

export default ContactUs
