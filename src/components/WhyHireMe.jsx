import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaUsers, FaRocket, FaLightbulb, FaGraduationCap } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { whyHireData } from "../data/whyHireData";

const icons = [
  <FaCode />,
  <FaRocket />,
  <FaLaptopCode />,
  <FaLightbulb />,
  <FaUsers />,
  <FaGraduationCap />,
];

function WhyHireMe() {
  return (
    <section id="whyhire" className="py-28 bg-slate-950">
      <Container>

        <SectionTitle
          subtitle="Why Choose Me"
          title="Why Hire Me?"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {whyHireData.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >

              <GlassCard>

                <div className="text-4xl text-cyan-400 mb-5">
                  {icons[index]}
                </div>

                <h3 className="text-xl font-bold text-white mb-4">
                  {item.title}
                </h3>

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

export default WhyHireMe;