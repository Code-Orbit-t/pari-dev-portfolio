import { useState } from "react"

import { motion } from "framer-motion"

import SectionHeading from "@/components/shared/SectionHeading"

import ProjectCard from "@/components/cards/ProjectCard"

import { projects } from "@/constants/projects"

import { fadeUp } from "@/utils/animations"

const filters = [
  "all",
  "frontend",
  "fullstack",
  "uiux",
]

const ProjectsSection = () => {

  const [activeFilter, setActiveFilter] =
    useState("all")

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) =>
            project.category ===
            activeFilter
        )
  return (
    <section
      id="projects"
      className="
        min-h-screen
        px-4
        sm:px-6
        py-20
        md:py-24
      "
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="
          max-w-7xl
          mx-auto
        "
      >

        <SectionHeading
          subtitle="My Work"
          title="Featured Projects"
        />
        <div
  className="
    flex
    flex-wrap
    gap-4

    mb-10
  "
>

  {filters.map((filter) => (
    <button
      key={filter}

      onClick={() =>
        setActiveFilter(filter)
      }

      className={`
        px-5
        py-2

        rounded-2xl

        capitalize

        transition-all
        duration-300

        ${
          activeFilter === filter
            ? `
              bg-cyan-400
              text-black
            `
            : `
              glass-card
              text-slate-300
            `
        }
      `}
    >
      {filter}
    </button>
  ))}

</div>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
        >

          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.title}

              title={project.title}

              description={project.description}

              tech={project.tech}

              github={project.github}

              live={project.live}

              image={project.image}
            />
          ))}

        </div>

      </motion.div>
    </section>
  )
}

export default ProjectsSection