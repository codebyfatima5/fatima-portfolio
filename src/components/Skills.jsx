import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { skills } from "../data/skillsData";

function Skills() {
  return (
    <section
      id="skills"
      className="py-28 bg-slate-900"
    >
      <Container>

        <SectionTitle
          subtitle="Technical Skills"
          title="Tech Stack"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {skills.map((category, index) => (

            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              viewport={{ once: true }}
            >

              <GlassCard>

                <h3 className="text-2xl font-bold text-cyan-400 mb-6">

                  {category.category}

                </h3>

                <div className="space-y-4">

                  {category.items.map((skill) => (

                    <div
                      key={skill}
                      className="flex items-center gap-3"
                    >

                      <FaCheckCircle className="text-cyan-400"/>

                      <span className="text-gray-300">

                        {skill}

                      </span>

                    </div>

                  ))}

                </div>

              </GlassCard>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default Skills;