import SectionHeading from "@/components/ui/SectionHeading"

import ProjectCard from "@/components/cards/ProjectCard"

import { projects } from "@/constants/projects"

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="
        py-32
        px-6
      "
    >
      <div className="max-w-7xl mx-auto">

        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of modern applications and systems built with scalable technologies."
        />

        <div
          className="
            grid
            lg:grid-cols-2
            gap-10
            mt-20
          "
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              image={project.image}
              tech={project.tech}
              github={project.github}
              live={project.live}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default ProjectsSection