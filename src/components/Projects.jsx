import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Good Gather",
    img: "https://i.ibb.co/hR5jTJD2/good-gather.png",
    desc: "Good Gather is a community-driven event management platform where users can create, manage, and participate in social, environmental, and charity-based events.",
    link: "https://regal-madeleine-5af8d9.netlify.app/",
  },
  {
    title: "GreenNest ",
    img: "https://i.ibb.co/ycjJ2NJX/green-nest.png",
    desc: "GreenNest is a modern, single-page web application designed for plant lovers to explore, purchase, and care for indoor plants. The platform also allows users to book consultations with plant care experts, making it easier to maintain a healthy, green living space",
    link: "https://green-nest-a-9.netlify.app/",
  },
  {
    title: "App Store",
    img: "https://i.ibb.co/b5L1WCmw/App-Store.png",
    desc: "A modern App Store web application built with React, Tailwind CSS, and React Router, allowing users to browse trending apps, view detailed app information, and manage installations using localStorage.",
    link: "https://incredible-swan-13a906.netlify.app/",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.99 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((p) => (
            <motion.article
              key={p.title}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 border-gray-200 flex flex-col"
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 240 }}
            >
              <motion.div
                className="mb-6 rounded-md overflow-hidden shadow-md"
                whileHover={{ scale: 1.03 }}
              >
                <motion.img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-auto object-cover"
                  initial={{ scale: 0.98, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </motion.div>

              <motion.h3 className="text-xl font-bold mb-2" layout>
                {p.title}
              </motion.h3>

              <motion.p
                className="text-gray-600 dark:text-gray-400 text-sm mb-6"
                layout
              >
                {p.desc}
              </motion.p>

              <motion.a
                className="mt-auto inline-block text-center py-3 px-6 rounded-lg text-gray-700 font-semibold border-2 border-gray-300 bg-gray-100 hover:bg-gray-200"
                href={p.link}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                View Project
              </motion.a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
