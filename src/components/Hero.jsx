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
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Hero = () => {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <div className="text-center lg:text-left">
            <motion.p className="text-xl mb-4" variants={itemVariants}>
              Hey, I'm Nasim Ferdous. 👋
            </motion.p>

            <motion.h1
              className="text-7xl xl:text-8xl font-black leading-tight"
              variants={itemVariants}
            >
              <span className="text-brand-purple">Frontend</span>
              <br />
              Developer
            </motion.h1>

            <motion.p className="mt-8 text-lg max-w-lg" variants={itemVariants}>
              I'm a passionate frontend developer based in Italy, crafting
              beautiful, user-friendly web experiences.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white text-brand-purple font-semibold py-3 px-8 rounded-lg border-2 border-brand-purple inline-block"
                href="#projects"
              >
                Browse Projects
              </motion.a>
            </motion.div>
          </div>

          <motion.div className="flex justify-center" variants={itemVariants}>
            <motion.div
              className="relative w-80 h-80 lg:w-96 lg:h-96"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div className="absolute inset-0 rounded-full border-[10px] border-white shadow-glow-purple"></div>
              <div className="absolute inset-[12px] rounded-full border-2 border-purple-200"></div>
              <motion.img
                alt="Luca's profile"
                className="relative w-full h-full object-cover rounded-full"
                src="https://i.ibb.co/ZpWXB1L9/portfolio-image2.jpg"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
