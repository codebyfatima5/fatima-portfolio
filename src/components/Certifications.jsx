import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaAward } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

import { certifications } from "../data/certificationsData";

function Certifications() {
  return (
    <section
      id="certifications"
      className="py-28 bg-slate-900"
    >
      <Container>

        <SectionTitle
          subtitle="Achievements"
          title="Professional Certifications"
        />

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >

          {certifications.map((certificate, index) => (

            <SwiperSlide key={index}>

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
                  duration: .6,
                }}
              >

                <GlassCard className="h-full">

                  {/* Certificate Image */}

                  <div className="relative overflow-hidden rounded-2xl">

                    <img
                      src={certificate.image}
                      alt={certificate.title}
                      className="
                        w-full
                        h-64
                        object-cover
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
                      <FaAward />
                    </div>

                  </div>

                  <div className="mt-6">

                    <h3 className="text-xl font-bold text-white">

                      {certificate.title}

                    </h3>

                    <p className="text-cyan-400 mt-2">

                      {certificate.issuer}

                    </p>
                                        {/* View Certificate Button */}

                    <a
                      href={certificate.pdf}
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
                      View Certificate
                    </a>

                  </div>

                </GlassCard>

              </motion.div>

            </SwiperSlide>

          ))}

        </Swiper>

      </Container>

    </section>
  );
}

export default Certifications;