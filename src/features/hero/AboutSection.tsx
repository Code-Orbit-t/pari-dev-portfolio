import { motion } from "framer-motion"

import SectionHeading from "@/components/shared/SectionHeading"

import { fadeUp } from "@/utils/animations"

const AboutSection = () => {
  return (
    <section
      id="about"
      className="
        min-h-screen
        px-4
        sm:px-6
        py-20
        md:py-24
      "
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="
          max-w-6xl
          mx-auto
        "
      >
        <SectionHeading
          subtitle="Introduction"
          title="About Me"
        />

        <div
          className="
            glass-card
            rounded-[30px]
            p-8
            md:p-10
          "
        >

          <p
            className="
              text-slate-300
              leading-loose
              text-base
              md:text-lg
            "
          >
            I am a frontend developer passionate
            about creating immersive and futuristic
            web experiences using modern technologies
            like React, TypeScript, Tailwind CSS and
            advanced animation systems.

            <br />
            <br />

            I love building visually appealing,
            scalable and production-grade applications
            with smooth user experiences and modern
            design systems.
          </p>

        </div>

      </motion.div>
    </section>
  )
}

export default AboutSection