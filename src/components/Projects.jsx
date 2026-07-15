import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
} from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { projects } from "../data/projectsData";

function Projects() {
  return (
    <section
      id="projects"
      className="py-28 bg-slate-950"
    >
      <Container>

        <SectionTitle
          subtitle="My Work"
          title="Featured Projects"
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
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
                duration: 0.6,
                delay: index * 0.1,
              }}
            >

              <GlassCard className="h-full flex flex-col hover:-translate-y-3 transition duration-500">

                {/* Project Preview */}

                <div
                  className="
                  relative
                  h-52
                  rounded-2xl
                  overflow-hidden
                  bg-gradient-to-br
                  from-cyan-500
                  via-slate-900
                  to-violet-600
                  flex
                  items-center
                  justify-center
                "
                >                  {/* Featured Badge */}

                  {project.featured && (
                    <span
                      className="
                        absolute
                        top-4
                        right-4
                        px-3
                        py-1
                        rounded-full
                        bg-cyan-400
                        text-slate-900
                        text-xs
                        font-bold
                        shadow-lg
                      "
                    >
                      Featured
                    </span>
                  )}

                  {/* Project Icon */}

                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                    }}
                    className="
                      w-24
                      h-24
                      rounded-full
                      bg-white/10
                      backdrop-blur-xl
                      flex
                      items-center
                      justify-center
                      border
                      border-white/20
                    "
                  >
                    <FaCode className="text-5xl text-cyan-400" />
                  </motion.div>

                </div>

                {/* Content */}

                <div className="flex flex-col flex-1 mt-6">

                  <h3 className="text-2xl font-bold text-white">

                    {project.title}

                  </h3>

                  <p className="text-gray-400 leading-7 mt-4">

                    {project.description}

                  </p>

                  {/* Tech Stack */}

                  <div className="flex flex-wrap gap-2 mt-6">

                    {project.tech.map((tech) => (

                      <span
                        key={tech}
                        className="
                          px-3
                          py-1
                          rounded-full
                          bg-cyan-500/10
                          border
                          border-cyan-500/20
                          text-cyan-300
                          text-sm
                        "
                      >

                        {tech}

                      </span>

                    ))}

                  </div>
                                    {/* Buttons */}

                  <div className="mt-8 flex gap-4">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex-1
                        flex
                        items-center
                        justify-center
                        gap-2
                        py-3
                        rounded-xl
                        bg-slate-800
                        text-white
                        hover:bg-cyan-500
                        hover:text-slate-900
                        transition-all
                        duration-300
                      "
                    >
                      <FaGithub />
                      Code
                    </a>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex-1
                        flex
                        items-center
                        justify-center
                        gap-2
                        py-3
                        rounded-xl
                        bg-cyan-500
                        text-slate-900
                        font-semibold
                        hover:bg-cyan-400
                        transition-all
                        duration-300
                      "
                    >
                      <FaExternalLinkAlt />
                      Live
                    </a>

                  </div>

                </div>

              </GlassCard>

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
}

export default Projects;