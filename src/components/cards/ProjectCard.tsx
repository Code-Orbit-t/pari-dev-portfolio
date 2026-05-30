type ProjectCardProps = {
  title: string

  description: string

  tech: string[]

  github: string

  live: string
  image: string
}

const ProjectCard = ({
  title,
  description,
  tech,
  github,
  live,
  image,
}: ProjectCardProps) => {
  return (
    <div
      className="
        glass-card
        rounded-3xl
        p-6

        h-full

        flex
        flex-col
        justify-between

        hover:scale-[1.02]
        hover:-translate-y-1

        transition-all
        duration-300
      "
    >
      <img
  src={image}

  alt={title}

  className="
    w-full
    h-[220px]

    object-cover

    rounded-2xl

    mb-6
  "
/>



      {/* TITLE */}
      <h3
        className="
          text-2xl
          font-bold
          mb-4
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
        "
      >
        {description}
      </p>

      {/* TECH STACK */}
      <div className="flex flex-wrap gap-3 mb-8">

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
            px-5
            py-3

            rounded-xl

            border
            border-cyan-400/30

            hover:bg-cyan-400/10

            text-center

            transition-all
          "
        >
          GitHub
        </a>

        <a
          href={live}
          target="_blank"
          className="
            px-5
            py-3

            rounded-xl

            bg-cyan-400
            text-black
            font-semibold

            hover:scale-105

            text-center

            transition-all
          "
        >
          Live Demo
        </a>

      </div>

    </div>
  )
}

export default ProjectCard