
import { motion } from "framer-motion";
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  Send,
  Sparkles,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0b0714] px-6 py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-700/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-purple-400">
            <Sparkles size={17} />
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Let's Work <span className="text-purple-400">Together</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-purple-500" />

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            Have a project idea or an opportunity to discuss?
            I'd love to connect, collaborate and create something meaningful.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl border border-purple-500/30 bg-[#160d27]/70 p-8 text-center shadow-xl shadow-purple-900/10 md:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600/20 text-purple-300">
            <Mail size={32} />
          </div>

          <h3 className="mt-6 text-2xl font-bold text-white">
            Let's Start a Conversation
          </h3>

          <p className="mt-3 text-gray-400">
            Feel free to reach out through email or connect with me
            on social platforms.
          </p>

          <a
            href="mailto:dilkinawodya103@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-600/30 transition hover:bg-purple-500"
          >
            Contact Me
            <Send size={18} />
          </a>

          <div className="mt-10 flex justify-center gap-5">
            <a
              href="https://github.com/dilnawo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-purple-400/30 p-3 text-purple-300 transition hover:bg-purple-600"
            >
              <Code2 size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/dilki-nawodya-7b6452358/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-purple-400/30 p-3 text-purple-300 transition hover:bg-purple-600"
            >
              <BriefcaseBusiness size={22} />
            </a>

            <a
              href="mailto:dilkinawodya103@gmail.com"
              aria-label="Email"
              className="rounded-full border border-purple-400/30 p-3 text-purple-300 transition hover:bg-purple-600"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <p className="mt-12 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Dilki Nawodya. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;
