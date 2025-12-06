import React from "react";
import { motion } from "framer-motion";

const skills = [
  { id: 1, name: "HTML / CSS", pct: 95 },
  { id: 2, name: "JavaScript", pct: 90 },
  { id: 3, name: "React", pct: 85 },
  { id: 4, name: "TailwindCss", pct: 85 },
  { id: 5, name: "Express.js", pct: 85 },
  { id: 6, name: "MongoDb", pct: 85 },
  { id: 7, name: "UI/UX", pct: 80 },
];

const gradients = [
  "from-pink-500 via-red-500 to-yellow-400",
  "from-indigo-500 via-purple-500 to-pink-500",
  "from-green-400 via-teal-400 to-cyan-400",
  "from-yellow-400 via-orange-400 to-red-400",
  "from-blue-400 via-sky-400 to-indigo-400",
  "from-emerald-400 via-lime-400 to-yellow-300",
  "from-violet-400 via-fuchsia-400 to-pink-400",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Skills = () => {
  return (
    <section id="skills" className="py-16">
      <div className="max-w-5xl mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold mb-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Skills
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {skills.map((s, idx) => {
            const grad = gradients[idx % gradients.length];
            const initials = s.name
              .split(" ")
              .map((p) => p[0])
              .join("")
              .slice(0, 2);

            return (
              <motion.div
                key={s.id}
                className="space-y-3 p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm"
                variants={item}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 flex items-center justify-center rounded-md bg-gradient-to-br ${grad} text-white font-semibold shadow-md`}
                    >
                      {initials}
                    </div>
                    <div className="text-sm font-medium">{s.name}</div>
                  </div>
                  <span className="text-sm font-semibold">{s.pct}%</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className={`h-3 rounded-full bg-gradient-to-r ${grad}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
