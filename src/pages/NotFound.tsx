import { motion } from "framer-motion"

import GlowButton from "@/components/ui/GlowButton"

const NotFound = () => {
  return (
    <div
      className="
        min-h-screen

        flex
        items-center
        justify-center

        px-4
      "
    >

      <motion.div

        initial={{
          opacity: 0,
          scale: 0.9,
        }}

        animate={{
          opacity: 1,
          scale: 1,
        }}

        transition={{
          duration: 0.8,
        }}

        className="
          glass-card

          rounded-[40px]

          p-10

          text-center

          max-w-2xl
          w-full
        "
      >

        <h1
          className="
            text-7xl
            md:text-9xl

            font-bold

            text-cyan-400

            glow-text
          "
        >
          404
        </h1>

        <h2
          className="
            text-3xl
            md:text-5xl

            font-bold

            mt-6
          "
        >
          Page Not Found
        </h2>

        <p
          className="
            text-slate-300

            leading-relaxed

            mt-6
          "
        >
          The page you are looking for
          does not exist or has been moved.
        </p>

        <div className="mt-10">

          <a href="/">

            <GlowButton primary>
              Back To Home
            </GlowButton>

          </a>

        </div>

      </motion.div>

    </div>
  )
}

export default NotFound