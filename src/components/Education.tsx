
import { motion } from "framer-motion";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  Sparkles,
} from "lucide-react";

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#0b0714] px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-purple-400">
            <Sparkles size={17} />
            MY ACADEMIC JOURNEY
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Education <span className="text-purple-400">Journey</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-purple-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-3xl rounded-3xl border border-purple-500/30 bg-[#160d27]/70 p-8 shadow-xl shadow-purple-900/10 transition hover:border-purple-400/60 md:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-purple-600/20 text-purple-300">
              <GraduationCap size={34} />
            </div>

            <div className="flex-1">
              <span className="inline-block rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-300">
                Undergraduate · Current
              </span>

              <h3 className="mt-5 text-2xl font-bold text-white">
                University of Moratuwa
              </h3>

              <p className="mt-2 text-lg font-medium text-purple-300">
                BSc (Hons) in Information Technology & Management
              </p>

              <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400 sm:flex-row sm:gap-6">
                <span className="flex items-center gap-2">
                  <CalendarDays size={17} className="text-purple-400" />
                  2024 – Present
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-purple-400" />
                  Moratuwa, Sri Lanka
                </span>
              </div>

              <p className="mt-6 leading-7 text-gray-400">
                Currently pursuing my undergraduate degree,
                developing knowledge in information technology,
                software development, management and innovative
                digital solutions.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
