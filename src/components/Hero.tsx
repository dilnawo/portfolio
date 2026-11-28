

import { motion } from "framer-motion";

import profile from "../assets/dilki-profile-transparent.png";
import {
  ArrowUpRight,
  Download,
  BriefcaseBusiness,
  Mail,
  Code2,
  Cpu,
  Laptop,
  Sparkles,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center
      overflow-hidden bg-[#0b0714] px-5 pt-28 pb-12 sm:px-6 sm:pb-16"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2
        h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2
        rounded-full bg-purple-700/10 blur-[100px]
        sm:h-[500px] sm:w-[500px] sm:blur-[120px]"
      />

      <div
        className="relative mx-auto grid w-full max-w-7xl
        items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <p
            className="mb-5 flex items-center gap-3
            text-xs tracking-widest text-purple-400 sm:text-sm"
          >
            <Sparkles size={18} />
            WELCOME TO MY DIGITAL WORLD
          </p>

          <h1
            className="text-4xl font-bold leading-tight
            text-white sm:text-5xl md:text-7xl"
          >
            Hi, I'm
            <br />
            <span
              className="bg-gradient-to-r from-purple-400
              via-fuchsia-400 to-purple-300
              bg-clip-text text-transparent"
            >
              Dilki Nawodya
            </span>
          </h1>

          <p className="mt-5 text-base font-medium text-gray-300 sm:text-lg">
            IT Undergraduate
            <span className="mx-2 text-purple-400 sm:mx-3">|</span>
            Developer
          </p>

          <p
            className="mt-5 max-w-lg text-sm leading-7
            text-gray-400 sm:mt-6 sm:text-base sm:leading-8"
          >
            I blend technology, design and creativity
            to build meaningful, user-centric and
            innovative digital experiences.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-full
              bg-purple-600 px-5 py-3 text-sm font-semibold
              text-white shadow-lg shadow-purple-600/30
              transition hover:bg-purple-500
              sm:px-7 sm:py-3.5 sm:text-base"
            >
              Explore My Work
              <ArrowUpRight size={19} />
            </a>

            <a
              href="/Dilki-CV.pdf"
              download
              className="flex items-center gap-2 rounded-full
              border border-purple-400/50 px-5 py-3
              text-sm text-white transition hover:bg-purple-500/10
              sm:px-7 sm:py-3.5 sm:text-base"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex gap-4 sm:mt-9 sm:gap-5">
            <a
              href="https://github.com/dilnawo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-purple-400/30
              p-3 text-purple-300 transition hover:bg-purple-600"
            >
              <Code2 size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/dilki-nawodya-7b6452358/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-purple-400/30
              p-3 text-purple-300 transition hover:bg-purple-600"
            >
              <BriefcaseBusiness size={21} />
            </a>

            <a
              href="mailto:dilkinawodya103@gmail.com"
              aria-label="Email"
              className="rounded-full border border-purple-400/30
              p-3 text-purple-300 transition hover:bg-purple-600"
            >
              <Mail size={21} />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative mx-auto flex aspect-square
          w-full max-w-[300px] items-center justify-center
          sm:max-w-md"
        >
          {/* Outer Rotating Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-3 rounded-full
            border border-dashed border-purple-400/40
            sm:inset-5"
          />

          {/* Inner Rotating Orbit */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-8 rounded-full
            border border-purple-400/30
            shadow-[0_0_80px_rgba(168,85,247,0.15)]
            sm:inset-12"
          />

          {/* Animated Purple Glow */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-52 w-52 rounded-full
            bg-purple-600/30 blur-[80px]
            sm:h-80 sm:w-80 sm:blur-[100px]"
          />

          {/* Profile Photo */}
          <motion.div
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex h-full w-full
            items-center justify-center
            drop-shadow-[0_0_35px_rgba(168,85,247,0.35)]"
          >
            <img
              src={profile}
              alt="Dilki Nawodya - IT Undergraduate and Developer"
             className="h-full w-full object-contain object-bottom"
             />
          </motion.div>

          {/* Floating Code Icon */}
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotate: [-5, 5, -5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-8 z-20
            rounded-2xl border border-purple-400/30
            bg-[#1b1230] p-3 text-purple-300
            shadow-xl shadow-purple-500/30
            sm:right-2 sm:top-12 sm:p-4"
          >
            <Code2 size={25} className="sm:h-[30px] sm:w-[30px]" />
          </motion.div>

          {/* Floating CPU Icon */}
          <motion.div
            animate={{
              y: [10, -10, 10],
              rotate: [5, -5, 5],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-12 left-0 z-20
            rounded-2xl border border-purple-400/30
            bg-[#1b1230] p-3 text-purple-300
            shadow-xl shadow-purple-500/30
            sm:bottom-16 sm:p-4"
          >
            <Cpu size={25} className="sm:h-[30px] sm:w-[30px]" />
          </motion.div>

          {/* Floating Laptop Icon */}
          <motion.div
            animate={{
              y: [-8, 8, -8],
              rotate: [-4, 4, -4],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-8 right-0 z-20
            rounded-2xl border border-purple-400/30
            bg-[#1b1230] p-3 text-purple-300
            shadow-xl shadow-purple-500/30
            sm:bottom-10 sm:right-2 sm:p-4"
          >
            <Laptop size={25} className="sm:h-[30px] sm:w-[30px]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
