import { motion } from "framer-motion";
import { FaMedal, FaExternalLinkAlt } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { badges } from "../data/badgesData";

function Badges() {
  return (
    <section
      id="badges"
      className="py-28 bg-slate-950"
    >
      <Container>

        <SectionTitle
          subtitle="Digital Credentials"
          title="Cisco Badges"
        />

        <div className="grid md:grid-cols-2 gap-8">

          {badges.map((badge, index) => (

            <motion.div
              key={index}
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
                delay: index * 0.2,
              }}
            >

              <GlassCard className="h-full">

                {/* Badge Image */}

                <div className="relative overflow-hidden rounded-2xl">

                  <img
                    src={badge.image}
                    alt={badge.title}
                    className="
                      w-full
                      h-72
                      object-contain
                      bg-white
                      p-6
                      transition
                      duration-500
                      hover:scale-105
                    "
                  />

                  <div
                    className="
                      absolute
                      top-4
                      right-4
                      w-12
                      h-12
                      rounded-full
                      bg-cyan-500
                      flex
                      items-center
                      justify-center
                      text-slate-900
                      text-xl
                    "
                  >
                    <FaMedal />
                  </div>

                </div>

                <div className="mt-6">

                  <h3 className="text-2xl font-bold text-white">

                    {badge.title}

                  </h3>

                  <p className="text-cyan-400 mt-2">

                    {badge.issuer}

                  </p>
                                    <a
                    href={badge.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-6
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      w-full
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
                    View Badge
                  </a>

                </div>

              </GlassCard>

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
}

export default Badges;