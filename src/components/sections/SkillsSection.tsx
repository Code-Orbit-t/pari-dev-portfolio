import { motion } from "framer-motion"

import SectionHeading from "@/components/shared/SectionHeading"

import { skills } from "@/constants/skills"

import { fadeUp } from "@/utils/animations"

const SkillsSection = () => {
  return (
    <section
      id="skills"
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
          subtitle="My Stack"
          title="Skills & Technologies"
        />

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-6
          "
        >

          {skills.map((skill) => (
            <div
              key={skill.title}
              className="
                glass-card
                rounded-3xl
                p-6

                hover:scale-[1.02]
                hover:-translate-y-1

                transition-all
                duration-300
              "
            >

              {/* TOP */}
              <div className="flex justify-between mb-4">

                <h3
                  className="
                    text-xl
                    font-semibold
                  "
                >
                  {skill.title}
                </h3>

                <span className="text-cyan-400">
                  {skill.level}
                </span>

              </div>

              {/* BAR */}
              <div
                className="
                  w-full
                  h-3
                  bg-slate-800
                  rounded-full
                  overflow-hidden
                "
              >

                <motion.div
                  initial={{ width: 0 }}

                  whileInView={{
                    width: skill.level,
                  }}

                  transition={{
                    duration: 1,
                  }}

                  className="
                    h-full
                    bg-cyan-400
                    rounded-full
                  "
                />

              </div>

            </div>
          ))}

        </div>

      </motion.div>
    </section>
  )
}

export default SkillsSection