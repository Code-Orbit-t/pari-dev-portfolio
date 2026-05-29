import SectionHeading from "@/components/ui/SectionHeading.tsx"

import SkillCard from "@/components/cards/SkillCard"

import { skills } from "@/constants/skills"

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="
        py-32
        px-6
      "
    >
      <div className="max-w-7xl mx-auto">

        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies and systems I use to build modern digital experiences."
        />

        <div
          className="
            grid
            md:grid-cols-2
            gap-8
            mt-16
          "
        >
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.title}
              title={skill.title}
              description={skill.description}
              level={skill.level}
              icon={skill.icon}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default SkillsSection