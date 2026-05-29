import { motion } from "framer-motion"

import SectionHeading from "@/components/shared/SectionHeading"

import { projects } from "@/constants/projects"

import ProjectCard from "./ProjectCard"

import { fadeUp } from "@/utils/animations"

const ProjectsSection = () => {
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
          max-w-6xl
          mx-auto
        "
      >
        <SectionHeading
          subtitle="My Work"
          title="Featured Projects"
        />

        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
        >

          {projects.map((project) => (
            <ProjectCard
              key={project.title}

              title={project.title}

              description={project.description}

              tech={project.tech}

              github={project.github}

              live={project.live}
            />
          ))}

        </div>
      </motion.div>
    </section>
  )
}

export default ProjectsSection