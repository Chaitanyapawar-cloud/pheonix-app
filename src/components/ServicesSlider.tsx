"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Free Website Hosting",
    image: "/images/free-host.png",
    description: "Free website hosting for life time.",
  },
  {
    title: "Free Standard Domain ",
    image: "/images/std-domain.png",
    description: "Free standard domain for your business",
  },
  {
    title: "Our Services",
    image: "/images/our-services.png",
    description: "We offer a wide range of website services.",
  }
];

export default function ServicesSlider() {
  return (
    <section className="relative overflow-hidden py-16 bg-white">
      
      {/* Section Heading */}
      <div className="mx-auto mb-10 max-w-6xl px-4 text-center">
        <h2 className="text-3xl font-bold md:text-5xl">
          What we offer with our services
        </h2>
        

      </div>

      {/* Slider */}
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: "linear",
          }}
          className="flex gap-6 w-max px-4"
        >
          {[...services, ...services].map((service, index) => (
            <div
              key={index}
              className="
                  group
                  relative
                  w-[260px]
                  h-[325px]
                  md:w-[320px]
                  md:h-[400px]
                  overflow-hidden
                  rounded-2xl
                  bg-white
                  shadow-xl
                  flex-shrink-0
                  "
                        >
              {/* Image */}
              <img
                src={service.image}
                alt={service.title}
               className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm text-white/80">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}