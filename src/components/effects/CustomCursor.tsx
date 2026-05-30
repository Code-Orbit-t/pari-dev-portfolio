import { useEffect, useState } from "react"

import { motion } from "framer-motion"

const CustomCursor = () => {
  const [position, setPosition] =
    useState({
      x: 0,
      y: 0,
    })

  useEffect(() => {
    const moveCursor = (
      e: MouseEvent
    ) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener(
      "mousemove",
      moveCursor
    )

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      )
    }
  }, [])

  return (
    <motion.div
      animate={{
        x: position.x - 100,
        y: position.y - 100,
      }}

      transition={{
        type: "spring",
        damping: 25,
        stiffness: 200,
      }}

      className="
        hidden
        md:block

        fixed
        top-0
        left-0

        w-[200px]
        h-[200px]

        rounded-full

        pointer-events-none

        z-[1]

        bg-cyan-400/10

        blur-3xl
      "
    />
  )
}

export default CustomCursor