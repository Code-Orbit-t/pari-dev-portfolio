import { motion } from "framer-motion"

import { scaleIn } from "@/utils/animations"

type ProjectCardProps = {
  title: string

  description: string

  tech: string[]

  github: string

  live: string
}

const ProjectCard = ({
  title,
  description,
  tech,
  github,
  live,
}: ProjectCardProps) => {
  return (
  <motion.div

    variants={scaleIn}

    initial="hidden"

    whileInView="visible"

    viewport={{ once: true }}







     className="
  glass-card
  rounded-3xl
  p-6
  h-full
  flex
  flex-col
  justify-between
  border
  border-cyan-400/10
  hover:border-cyan-400/30
  hover:scale-[1.02]
  hover:-translate-y-2
  hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
  transition-all
  duration-300
"
    >
      {/* TITLE */}
      <h3
        className="
  text-xl
  md:text-2xl
  font-bold
  mb-4
  break-words
"
      >
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p
        className="
  text-slate-300
  leading-relaxed
  mb-6
  text-sm
  md:text-base
"
      >
        {description}
      </p>

      {/* TECH STACK */}
      <div
  className="
    flex
    flex-wrap
    gap-2
    mb-8
  "
>
        {tech.map((item) => (
          <span
            key={item}
            className="
              px-3
              py-1
              rounded-full
              bg-cyan-400/10
              border
              border-cyan-400/20
              text-cyan-300
              text-sm
            "
          >
            {item}
          </span>
        ))}

      </div>

      {/* BUTTONS */}
      <div
  className="
    flex
    flex-col
    sm:flex-row
    gap-4
  "
>

        <a
          href={github}
          target="_blank"
          className="
  w-full
  sm:w-auto
  text-center
  px-5
  py-3
            rounded-xl
            border
            border-cyan-400/30
            hover:bg-cyan-400/10
            transition-all
          "
        >
          GitHub
        </a>

        <a
          href={live}
          target="_blank"
          className="
  w-full
  sm:w-auto
  text-center
  px-5
  py-3
            rounded-xl
            bg-cyan-400
            text-black
            font-semibold
            hover:scale-105
            transition-all
          "
        >
          Live Demo
        </a>

      </div>
    </motion.div>
  )
}

export default ProjectCard