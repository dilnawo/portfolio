
import { Code2, BriefcaseBusiness, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-purple-500/20 bg-[#0b0714] px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-purple-400">
              DN<span className="text-white">.</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Designing ideas. Building digital experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://github.com/dilnawo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-purple-400/30 p-3 text-purple-300 transition hover:bg-purple-600 hover:text-white"
            >
              <Code2 size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/dilki-nawodya-7b6452358/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-purple-400/30 p-3 text-purple-300 transition hover:bg-purple-600 hover:text-white"
            >
             <BriefcaseBusiness size={20} />
            </a>

            <a
              href="mailto:dilkinawodya103@gmail.com"
              aria-label="Email"
              className="rounded-full border border-purple-400/30 p-3 text-purple-300 transition hover:bg-purple-600 hover:text-white"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Back to Top */}
          <a
            href="#home"
            className="flex items-center gap-2 rounded-full border border-purple-400/30 px-5 py-3 text-sm text-purple-300 transition hover:bg-purple-600 hover:text-white"
          >
            Back to Top
            <ArrowUp size={18} />
          </a>

        </div>

        <div className="mt-10 border-t border-purple-500/20 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Dilki Nawodya. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
