import { motion } from "framer-motion"

type SkillCardProps = {
  title: string

  description: string

  level: string

  icon: React.ElementType

  index: number
}

const SkillCard = ({
  title,
  description,
  level,
  icon: Icon,
  index,
}: SkillCardProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        delay: index * 0.2,
        duration: 0.6,
      }}

      viewport={{
        once: true,
      }}

      className="
        glass-card
        rounded-3xl
        p-6
        border
        border-cyan-400/10
        hover:border-cyan-400/30
        transition-all
        duration-300
        hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]
        hover:-translate-y-2
      "
    >
      {/* ICON */}
      <div
        className="
          w-14
          h-14
          rounded-2xl
          bg-cyan-400/10
          flex
          items-center
          justify-center
          text-cyan-300
          mb-5
        "
      >
        <Icon size={28} />
      </div>

      {/* TITLE */}
      <h3
        className="
          text-xl
          font-semibold
          text-white
        "
      >
        {title}
      </h3>

      {/* DESC */}
      <p
        className="
          mt-3
          text-slate-400
          leading-relaxed
        "
      >
        {description}
      </p>

      {/* PROGRESS */}
      <div className="mt-6">

        <div
          className="
            flex
            justify-between
            text-sm
            mb-2
          "
        >
          <span className="text-slate-400">
            Proficiency
          </span>

          <span className="text-cyan-300">
            {level}
          </span>
        </div>

        <div
          className="
            h-2
            rounded-full
            bg-slate-800
            overflow-hidden
          "
        >
          <motion.div
            initial={{ width: 0 }}

            whileInView={{
              width: level,
            }}

            transition={{
              duration: 1,
              delay: 0.3,
            }}

            viewport={{
              once: true,
            }}

            className="
              h-full
              rounded-full
              bg-cyan-400
            "
          />
        </div>

      </div>
    </motion.div>
  )
}

export default SkillCard