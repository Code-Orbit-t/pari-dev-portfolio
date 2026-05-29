import { motion } from "framer-motion"

import {
  ExternalLink,
  Github,
} from "lucide-react"

type ProjectCardProps = {
  title: string

  description: string

  image: string

  tech: string[]

  github: string

  live: string

  index: number
}

const ProjectCard = ({
  title,
  description,
  image,
  tech,
  github,
  live,
  index,
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.6,
        delay: index * 0.2,
      }}

      viewport={{
        once: true,
      }}

      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-cyan-400/10
        bg-slate-900/40
        backdrop-blur-xl
        hover:border-cyan-400/30
        transition-all
        duration-500
      "
    >
      {/* IMAGE */}
      <div className="overflow-hidden">

        <img
          src={image}
          alt={title}
          className="
            w-full
            h-[260px]
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

      </div>

      {/* CONTENT */}
      <div className="p-6">

        <h3
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-4
            text-slate-400
            leading-relaxed
          "
        >
          {description}
        </p>

        {/* TECH */}
        <div
          className="
            flex
            flex-wrap
            gap-3
            mt-6
          "
        >
          {tech.map((item) => (
            <span
              key={item}
              className="
                px-3
                py-1
                rounded-full
                text-sm
                bg-cyan-400/10
                border
                border-cyan-400/20
                text-cyan-300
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
            gap-4
            mt-8
          "
        >

          <a
            href={live}
            target="_blank"
            className="
              flex
              items-center
              gap-2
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
            <ExternalLink size={18} />

            Live Demo
          </a>

          <a
            href={github}
            target="_blank"
            className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-xl
              border
              border-cyan-400/30
              text-white
              hover:bg-cyan-400/10
              transition-all
            "
          >
            <Github size={18} />

            Github
          </a>

        </div>

      </div>

      {/* GLOW */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-500
          bg-cyan-400/5
          pointer-events-none
        "
      />

    </motion.div>
  )
}

export default ProjectCard