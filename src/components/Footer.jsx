import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const item = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <footer className="py-10 border-t border-gray-200 dark:border-gray-700 mt-12">
      <motion.div
        className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div
          className="text-sm text-gray-600 dark:text-gray-400"
          variants={item}
        >
          © {new Date().getFullYear()} Nasim Ferdous. All rights reserved.
        </motion.div>

        <motion.div className="flex items-center space-x-4" variants={item}>
          <motion.a
            href="mailto:nasimferdouspust@gmail.com"
            className="text-gray-600 dark:text-gray-300 hover:text-brand-purple"
            whileHover={{ y: -3, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Email
          </motion.a>

          <motion.a
            href="https://github.com/nasim-ferdous"
            className="text-gray-600 dark:text-gray-300 hover:text-brand-purple"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            GitHub
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/nasim-ferdous/"
            className="text-gray-600 dark:text-gray-300 hover:text-brand-purple"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            LinkedIn
          </motion.a>

          <motion.p
            className="text-gray-600 dark:text-gray-300"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            WhatsApp: 01766096219
          </motion.p>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
