
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Layers,
  Sparkles,
} from "lucide-react";

const Projects = () => {
  const technologies = [
    "PHP",
    "MySQL",
    "HTML",
    "CSS",
    "JavaScript",
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0b0714] px-6 py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2
        h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2
        rounded-full bg-purple-700/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 flex items-center justify-center gap-2
            text-sm tracking-[0.3em] text-purple-400"
          >
            <Sparkles size={18} />
            MY RECENT WORK
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="text-purple-400">Projects</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full
            bg-purple-500"
          />

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            Here are some of the projects I have worked on,
            combining technology, creativity and problem-solving.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Completed Blog Project */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group overflow-hidden rounded-3xl border
              border-purple-500/20 bg-[#160d27]/70
              transition duration-500 hover:-translate-y-2
              hover:border-purple-400/60
              hover:shadow-xl hover:shadow-purple-500/10"
          >
            {/* Project Visual */}
            <div className="relative flex h-56 items-center
              justify-center overflow-hidden bg-gradient-to-br
              from-purple-900/50 via-[#1b1030] to-fuchsia-900/30"
            >
              <div className="absolute h-40 w-40 rounded-full
                bg-purple-500/20 blur-3xl"
              />

              <div className="relative flex h-28 w-28 items-center
                justify-center rounded-3xl border
                border-purple-300/30 bg-purple-500/10
                text-purple-300 shadow-2xl
                transition duration-500 group-hover:scale-110"
              >
                <Code2 size={55} />
              </div>

              <span className="absolute right-5 top-5 rounded-full
                border border-green-400/30 bg-green-400/10
                px-4 py-1.5 text-xs font-medium text-green-300"
              >
                Completed
              </span>
            </div>

            {/* Project Details */}
            <div className="p-7">
              <h3 className="text-2xl font-bold text-white
                transition group-hover:text-purple-300"
              >
                Blog Application
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                A dynamic blog application developed to create,
                manage and display blog posts using web technologies.
              </p>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border
                      border-purple-400/20 bg-purple-500/10
                      px-3 py-1.5 text-sm text-purple-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-8 flex items-center gap-5">
                <a
                  href="#"
                  className="flex items-center gap-2
                    text-sm font-semibold text-purple-300
                    transition hover:text-white"
                >
                  View Project
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="#"
                  className="flex items-center gap-2
                    text-sm font-semibold text-gray-400
                    transition hover:text-white"
                >
                  <Code2 size={17} />
                  Source Code
                </a>
              </div>
            </div>
          </motion.div>

          {/* Future Projects */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex min-h-[420px] flex-col items-center
              justify-center rounded-3xl border
              border-dashed border-purple-400/30
              bg-[#160d27]/40 p-8 text-center
              transition duration-500 hover:border-purple-400/60"
          >
            <div className="mb-6 flex h-20 w-20 items-center
              justify-center rounded-2xl bg-purple-500/10
              text-purple-300"
            >
              <Layers size={40} />
            </div>

            <h3 className="text-2xl font-bold text-white">
              More Projects Coming Soon
            </h3>

            <p className="mt-4 max-w-sm leading-7 text-gray-400">
              I am continuously learning, exploring new technologies
              and working on exciting ideas. Stay tuned for more!
            </p>

            <span className="mt-7 rounded-full border
              border-purple-400/30 bg-purple-500/10
              px-5 py-2 text-sm text-purple-300"
            >
              Currently Learning & Building
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
