import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { experienceData } from "../data/experienceData";

function Experience() {
  return (
    <section id="experience" className="py-28 bg-slate-950">
      <Container>

        <SectionTitle
          subtitle="Professional Journey"
          title="Experience"
        />

        <div className="relative border-l-2 border-cyan-500 ml-4">

          {experienceData.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="mb-12 ml-8"
            >

              <div className="absolute -left-[14px] w-7 h-7 rounded-full bg-cyan-400 flex items-center justify-center">
                <FaBriefcase className="text-slate-900 text-sm" />
              </div>

              <GlassCard>

                <div className="flex flex-wrap justify-between items-center mb-4">

                  <h3 className="text-2xl font-bold text-white">
                    {item.role}
                  </h3>

                  <span className="text-cyan-400 font-semibold">
                    {item.duration}
                  </span>

                </div>

                <h4 className="text-lg text-gray-300 mb-2">
                  {item.company}
                </h4>

                <span className="inline-block bg-cyan-500/20 text-cyan-400 px-4 py-1 rounded-full text-sm mb-4">
                  {item.type}
                </span>

                <p className="text-gray-400 leading-7">
                  {item.description}
                </p>

              </GlassCard>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default Experience;