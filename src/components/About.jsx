import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { aboutData } from "../data/aboutData";

function About() {
  return (
    <section
      id="about"
      className="py-28 bg-slate-900"
    >
      <Container>

        <SectionTitle
          subtitle="Who I Am"
          title="About Me"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >

            <GlassCard>

              <h3 className="text-3xl font-bold text-white mb-6">

                {aboutData.title}

              </h3>

              <p className="text-gray-400 leading-8">

                {aboutData.description}

              </p>

              <p className="text-gray-400 leading-8 mt-6">

                {aboutData.description2}

              </p>

            </GlassCard>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >

            <div className="grid gap-5">

              {aboutData.highlights.map((item) => (

                <GlassCard key={item}>

                  <div className="flex items-center gap-4">

                    <FaCheckCircle className="text-cyan-400 text-2xl"/>

                    <h4 className="text-white text-xl">

                      {item}

                    </h4>

                  </div>

                </GlassCard>

              ))}

            </div>

          </motion.div>

        </div>

      </Container>
    </section>
  );
}

export default About;