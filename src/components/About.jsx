import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const About = () => {
  return (
    <section id="about" className="py-16 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="text-4xl font-bold mb-6"
            variants={itemVariants}
          >
            About Me
          </motion.h2>

          <motion.p
            className="text-lg text-gray-700 dark:text-gray-300 mb-6"
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            I'm Nasim Ferdous, a frontend developer focused on building
            accessible, performant, and delightful web experiences. I enjoy
            working with modern tooling, component-driven UIs, and turning
            design into production-ready code.
          </motion.p>

          <motion.p
            className="text-gray-600 dark:text-gray-400"
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            I collaborate closely with designers and backend engineers to ship
            polished products. When I'm not coding, I explore UI animation,
            usability, and small experiments that improve developer experience.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
