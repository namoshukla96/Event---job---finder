"use client";

import React, { useContext } from "react";
import { motion } from "framer-motion";
import { FaStar, FaUsers, FaBriefcase } from "react-icons/fa";
import { Link } from "react-router-dom";
import AboutUs from "./AboutUs";
import { Context } from "./Context";

export default function Home() {
  const { user, company } = useContext(Context);

  return (
    <div className="min-h-screen w-screen bg-[#e0e5ec] text-[#333] px-6 py-16 flex flex-col items-center">
      <motion.div
        className="w-full max-w-4xl rounded-3xl px-10 py-14 text-center
          bg-[#e0e5ec] shadow-[20px_20px_40px_#c3c7ce,-20px_-20px_40px_#ffffff]
          hover:shadow-[inset_10px_10px_20px_#c3c7ce,inset_-10px_-10px_20px_#ffffff] transition-all duration-500"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Welcome to <span className="text-[#6c63ff]">EventEase</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-600 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Where magical events meet extraordinary talent. Host or hustle — the
          stage is yours!
        </motion.p>

        <motion.div
          className="flex justify-center gap-6 flex-wrap"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {/* Hire Talent Button */}
          {company ? (
            <Link to="/compLanding">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl text-lg font-semibold transition-all
                  bg-[#e0e5ec] shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]
                  hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                  text-[#6c63ff] hover:text-[#00bfa6] flex items-center gap-3"
              >
                <FaUsers className="text-xl" />
                🎯 Hire Talent
              </motion.div>
            </Link>
          ) : (
            <Link to="/compRegistration">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl text-lg font-semibold transition-all
                  bg-[#e0e5ec] shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]
                  hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                  text-[#6c63ff] hover:text-[#00bfa6] flex items-center gap-3"
              >
                <FaUsers className="text-xl" />
                🎯 Hire Talent
              </motion.div>
            </Link>
          )}

          {/* Find Work Button */}
          {user ? (
            <Link to="/userLanding">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl text-lg font-semibold transition-all
                  bg-[#e0e5ec] shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]
                  hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                  text-[#00bfa6] hover:text-[#6c63ff] flex items-center gap-3"
              >
                <FaBriefcase className="text-xl" />
                💼 Find Work
              </motion.div>
            </Link>
          ) : (
            <Link to="/userRegistration">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl text-lg font-semibold transition-all
                  bg-[#e0e5ec] shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]
                  hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                  text-[#00bfa6] hover:text-[#6c63ff] flex items-center gap-3"
              >
                <FaBriefcase className="text-xl" />
                💼 Find Work
              </motion.div>
            </Link>
          )}
        </motion.div>

        {/* Trusted By Section */}
        <motion.div
          className="mt-12 flex items-center justify-center space-x-3 text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div
            className="flex items-center gap-2 p-3 rounded-xl
            bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]"
          >
            <FaStar className="text-yellow-500" />
            <span className="font-medium">
              Trusted by 10,000+ event organizers & professionals
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        {[
          {
            number: "500+",
            label: "Events Hosted",
            color: "from-blue-500 to-cyan-500",
          },
          {
            number: "2,000+",
            label: "Talents Hired",
            color: "from-purple-500 to-pink-500",
          },
          {
            number: "98%",
            label: "Satisfaction Rate",
            color: "from-green-500 to-emerald-500",
          },
        ].map((stat, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl text-center
              bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition-all"
          >
            <div
              className={`text-3xl font-bold bg-gradient-to-r ${stat.color} text-transparent bg-clip-text mb-2`}
            >
              {stat.number}
            </div>
            <div className="text-gray-600 font-medium">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* AboutUs Section */}
      <div className="w-full mt-20">
        <AboutUs />
      </div>
    </div>
  );
}
