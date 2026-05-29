import {
  useEffect,
  useState,
} from "react"

const useActiveSection = () => {
  const [activeSection, setActiveSection] =
    useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections =
        document.querySelectorAll("section")

      sections.forEach((section) => {
        const top =
          window.scrollY

        const offset =
          section.offsetTop - 200

        const height =
          section.offsetHeight

        const id =
          section.getAttribute("id")

        if (
          top >= offset &&
          top < offset + height &&
          id
        ) {
          setActiveSection(id)
        }
      })
    }

    window.addEventListener(
      "scroll",
      handleScroll
    )

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      )
    }
  }, [])

  return activeSection
}

export default useActiveSection