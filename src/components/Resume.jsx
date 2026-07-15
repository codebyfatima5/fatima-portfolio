import { motion } from "framer-motion";
import {
  FaFilePdf,
  FaDownload,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

function Resume() {
  return (
    <section
      id="resume"
      className="py-28 bg-slate-900"
    >
      <Container>

        <SectionTitle
          subtitle="Professional Resume"
          title="Resume"
        />

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
        >

          <GlassCard>

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left Side */}

              <div>

                <div
                  className="
                    w-28
                    h-28
                    rounded-full
                    bg-cyan-500/20
                    flex
                    items-center
                    justify-center
                    text-cyan-400
                    text-5xl
                    mb-8
                  "
                >
                  <FaFilePdf />
                </div>

                <h2 className="text-4xl font-bold text-white">

                  Resume Preview

                </h2>

                <p className="text-cyan-400 text-lg mt-3">

                  Open to Internship & Full-Time Opportunities

                </p>

                <p className="text-gray-400 leading-8 mt-6">

                  Explore my professional journey,
                  internships, technical skills,
                  certifications, projects and achievements
                  in one professional resume.

                </p>

                <div className="space-y-4 mt-8">

                  <div className="flex items-center gap-4">

                    <FaEnvelope className="text-cyan-400" />

                    <span className="text-gray-300">
                      f88049669@gmail.com
                    </span>

                  </div>

                  <div className="flex items-center gap-4">

                    <FaMapMarkerAlt className="text-cyan-400" />

                    <span className="text-gray-300">
                      Punjab, Pakistan
                    </span>

                  </div>

                </div>

              </div>
                            {/* Right Side */}

              <div
                className="
                  bg-slate-800
                  rounded-3xl
                  p-10
                  border
                  border-white/10
                "
              >

                <h3 className="text-2xl font-bold text-white mb-8">

                  Download My Resume

                </h3>

                <a
                  href="/resume/Fatima_Haider_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-3
                    py-4
                    rounded-xl
                    bg-cyan-500
                    text-slate-900
                    font-bold
                    hover:bg-cyan-400
                    transition-all
                    duration-300
                  "
                >
                  <FaFilePdf />

                  View CV

                </a>

                <a
                  href="/resume/Fatima_Haider_Resume.pdf"
                  download
                  className="
                    mt-5
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-3
                    py-4
                    rounded-xl
                    border
                    border-cyan-500
                    text-cyan-400
                    font-semibold
                    hover:bg-cyan-500
                    hover:text-slate-900
                    transition-all
                    duration-300
                  "
                >
                  <FaDownload />

                  Download CV

                </a>

              </div>

            </div>

          </GlassCard>

        </motion.div>

      </Container>

    </section>
  );
}

export default Resume;