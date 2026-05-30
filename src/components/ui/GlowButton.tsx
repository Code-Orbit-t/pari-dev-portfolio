import {
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion"

type GlowButtonProps = {
  children: React.ReactNode

  primary?: boolean
}

const GlowButton = ({
  children,
  primary,
}: GlowButtonProps) => {
  const x = useMotionValue(0)

  const y = useMotionValue(0)

  const rotateX = useTransform(
    y,
    [-50, 50],
    [8, -8]
  )

  const rotateY = useTransform(
    x,
    [-50, 50],
    [-8, 8]
  )

  const handleMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect =
      e.currentTarget.getBoundingClientRect()

    const width = rect.width

    const height = rect.height

    const mouseX =
      e.clientX - rect.left

    const mouseY =
      e.clientY - rect.top

    const xPct =
      mouseX - width / 2

    const yPct =
      mouseY - height / 2

    x.set(xPct)

    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)

    y.set(0)
  }

  return (
    <motion.button
    style={{
  x,
  y,

}}

onMouseMove={handleMouseMove}

onMouseLeave={handleMouseLeave}

      whileHover={{
        scale: 1.05,
      }}

      whileTap={{
        scale: 0.96,
      }}

      className={`
        relative

        overflow-hidden

        px-6
        py-3

        rounded-2xl

        font-semibold

        transition-all
        duration-300

        ${
          primary
            ? `
              bg-cyan-400
              text-black

              hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]
            `
            : `
              border
              border-cyan-400/20

              text-cyan-300

              hover:bg-cyan-400/10
            `
        }
      `}
    >

      {/* GLOW EFFECT */}
      <span
        className="
          absolute
          inset-0

          bg-white/10

          opacity-0

          hover:opacity-100

          transition-all
          duration-300
        "
      />

      <span className="relative z-10">
        {children}
      </span>

    </motion.button>
  )
}

export default GlowButton