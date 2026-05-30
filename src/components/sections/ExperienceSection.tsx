import { motion } from "framer-motion"

import SectionHeading from "@/components/shared/SectionHeading"

import { fadeUp } from "@/utils/animations"

const experiences = [
  {
    year: "2026",

    title: "Frontend Developer",

    company: "Freelance",

    description:
      "Building futuristic and production-grade frontend applications using React and Tailwind CSS.",
  },

  {
    year: "2025",

    title: "React Developer",

    company: "Personal Projects",

    description:
      "Developed scalable portfolio systems, dashboards and interactive UI experiences.",
  },

  {
    year: "2024",

    title: "Started Web Development",

    company: "Learning Journey",

    description:
      "Started learning HTML, CSS, JavaScript and modern frontend development.",
  },
]

const ExperienceSection = () => {
  return (
    <section
      id="experience"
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
          max-w-5xl
          mx-auto
        "
      >

        <SectionHeading
          subtitle="Journey"
          title="Experience Timeline"
        />

        <div
          className="
            relative

            border-l
            border-cyan-400/20

            ml-4
            md:ml-10
          "
        >

          {experiences.map((item) => (
            <div
              key={item.year}

              className="
                relative

                mb-12

                pl-10
              "
            >

              {/* DOT */}
              <div
                className="
                  absolute
                  -left-[11px]
                  top-2

                  w-5
                  h-5

                  rounded-full

                  bg-cyan-400

                  shadow-[0_0_20px_rgba(34,211,238,0.6)]
                "
              />

              {/* CARD */}
              <div
                className="
                  glass-card

                  rounded-3xl

                  p-6

                  hover:scale-[1.02]

                  transition-all
                  duration-300
                "
              >

                <span
                  className="
                    text-cyan-400
                    text-sm
                  "
                >
                  {item.year}
                </span>

                <h3
                  className="
                    text-2xl
                    font-bold
                    mt-2
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    text-slate-400
                    mt-1
                  "
                >
                  {item.company}
                </p>

                <p
                  className="
                    text-slate-300
                    leading-relaxed
                    mt-4
                  "
                >
                  {item.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </motion.div>

    </section>
  )
}

export default ExperienceSection