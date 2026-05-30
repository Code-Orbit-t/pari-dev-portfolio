import {
  motion,
  useScroll,
  useSpring,
} from "framer-motion"

const ScrollProgress = () => {
  const { scrollYProgress } =
    useScroll()

  const scaleX = useSpring(
    scrollYProgress,
    {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001,
    }
  )

  return (
    <motion.div
      style={{
        scaleX,
      }}

      className="
        fixed
        top-0
        left-0

        right-0

        h-[4px]

        origin-left

        z-[999]

        bg-cyan-400

        shadow-[0_0_20px_rgba(34,211,238,0.7)]
      "
    />
  )
}

export default ScrollProgress