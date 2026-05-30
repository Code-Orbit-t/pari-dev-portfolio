import { useEffect, useState } from "react"

import {
  Moon,
  Sun,
} from "lucide-react"

const ThemeToggle = () => {

  const [dark, setDark] =
    useState(true)

  useEffect(() => {

    if (dark) {
      document.documentElement
        .classList.add("dark")
    } else {
      document.documentElement
        .classList.remove("dark")
    }

  }, [dark])

  return (
    <button

      onClick={() =>
        setDark(!dark)
      }

      className="
        fixed

        top-5
        right-20

        z-[999]

        w-12
        h-12

        rounded-2xl

        glass-card

        flex
        items-center
        justify-center

        hover:scale-110

        transition-all
      "
    >

      {dark
        ? <Sun />
        : <Moon />}

    </button>
  )
}

export default ThemeToggle