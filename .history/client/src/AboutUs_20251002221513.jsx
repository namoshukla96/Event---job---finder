import React from "react";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaUsers,
  FaHeart,
  FaRocket,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <div className="min-h-screen px-6 py-10 bg-[#e0e5ec] text-[#333] flex flex-col items-center">
      <motion.h1
        className="text-5xl font-extrabold mb-10 text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Try Catchers
      </motion.h1>

      <motion.div
        className="max-w-4xl text-lg leading-relaxed p-8 rounded-3xl
          bg-[#e0e5ec] shadow-[20px_20px_40px_#c3c7ce,-20px_-20px_40px_#ffffff]
          hover:shadow-[inset_10px_10px_20px_#c3c7ce,inset_-10px_-10px_20px_#ffffff] transition-all duration-500"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <p className="mb-6 text-gray-700">
          Try Catchers was founded with a bold vision — to revolutionize how
          event-based job seekers and hiring companies connect in real time.
          Built from the ground up by a dedicated trio —{" "}
          <strong className="text-[#6c63ff]">Namo</strong>,{" "}
          <strong className="text-[#6c63ff]">Nancy</strong>, and{" "}
          <strong className="text-[#6c63ff]">Kanchan</strong> — the project
          began as a passion and quickly turned into a mission to simplify the
          hiring process in event management.
        </p>

        <p className="mb-6 text-gray-700">
          We observed the challenges faced by event companies to hire the right
          talent instantly, and the struggles of skilled individuals to find
          on-demand work. With modern technology and a strong sense of empathy,
          we've built a platform that bridges this gap.
        </p>

        <p className="mb-6 text-gray-700">
          The journey wasn't easy, but it was fulfilling. Every feature on this
          platform — from urgent job alerts to personalized profiles — is
          handcrafted and driven by real-world needs. We continue to evolve,
          backed by a passionate team and a growing community.
        </p>

        <p className="mb-6 text-gray-700">
          Thank you for being a part of our journey.{" "}
          <span className="text-[#00bfa6] font-semibold">
            We're just getting started.
          </span>
        </p>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6c63ff] flex items-center gap-2">
            <FaUsers className="text-[#00bfa6]" />
            Our Team:
          </h2>
          <div className="flex flex-wrap gap-4">
            {["Namo", "Nancy", "Kanchan"].map((name, index) => (
              <motion.div
                key={name}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-xl
                  bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                  hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] transition-all"
              >
                <span className="text-gray-700 font-medium">{name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6c63ff] flex items-center gap-2">
            <FaEnvelope className="text-[#00bfa6]" />
            Contact Us:
          </h2>
          <motion.div
            className="mb-4 flex items-center p-3 rounded-xl
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]"
            whileHover={{ scale: 1.02 }}
          >
            <FaEnvelope className="mr-3 text-[#6c63ff]" />
            <a
              href="mailto:trycatchers.team@example.com"
              className="text-gray-700 hover:text-[#00bfa6] transition-colors duration-200"
            >
              trycatchers.team@example.com
            </a>
          </motion.div>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex gap-6 mt-8 justify-center"
        >
          <motion.a
            href="https://facebook.com/trycatchers"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            className="p-3 rounded-xl
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] transition-all text-blue-600"
          >
            <FaFacebook size={24} />
          </motion.a>

          <motion.a
            href="https://instagram.com/trycatchers"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            className="p-3 rounded-xl
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] transition-all text-pink-600"
          >
            <FaInstagram size={24} />
          </motion.a>

          <motion.a
            href="https://linkedin.com/company/trycatchers"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            className="p-3 rounded-xl
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] transition-all text-blue-500"
          >
            <FaLinkedin size={24} />
          </motion.a>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 p-6 rounded-2xl text-center
            bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]"
        >
          <FaHeart className="text-red-500 text-2xl mx-auto mb-2" />
          <p className="text-gray-700 italic">
            "Building connections that matter, one event at a time."
          </p>
          <FaRocket className="text-[#00bfa6] text-xl mx-auto mt-2" />
        </motion.div>
      </motion.div>
    </div>
  );
}
