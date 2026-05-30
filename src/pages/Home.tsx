import ExperienceSection from "@/components/sections/ExperienceSection"
import ContactSection from "@/components/sections/ContactSection"
import ProjectsSection from "@/components/sections/ProjectsSection"
import SkillsSection from "@/components/sections/SkillsSection"
import SectionDivider from "@/components/ui/SectionDivider"
import GlowButton from "@/components/ui/GlowButton"

import Footer from "@/features/footer/Footer"
import AboutSection from "@/features/hero/AboutSection"

import MainLayout from "@/layouts/MainLayout"

import { motion } from "framer-motion"

import { TypeAnimation } from "react-type-animation"

import { fadeUp } from "@/utils/animations"

const Home = () => {
  return (
    <MainLayout>

      {/* HERO */}
      <section
        id="home"
        className="
          min-h-screen
          flex
          items-center
          px-4
          sm:px-6
          lg:px-12
          perspective-[1200px]
        "
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"

          whileHover={{
  rotateX: 4,
  rotateY: -4,
}}

          className="
            glass-card
            rounded-[30px]
            p-6
            md:p-10
            max-w-3xl
            w-full
          "
        >

          <TypeAnimation
            sequence={[
              "FRONTEND DEVELOPER",
              1500,
              "REACT DEVELOPER",
              1500,
              "UI ENGINEER",
              1500,
            ]}
            wrapper="p"
            repeat={Infinity}
            className="
              text-cyan-400
              mb-4
              tracking-[4px]
            "
          />

          <motion.h1

  initial={{
    opacity: 0,
    y: 60,
  }}

  animate={{
    opacity: 1,
    y: 0,
  }}

  transition={{
    duration: 1,
  }}

  className="
    text-5xl
    sm:text-6xl
    md:text-7xl
    lg:text-8xl

    font-orbitron
    font-bold

    glow-text

    leading-tight
  "
>

  <motion.span
    initial={{
      opacity: 0,
      y: 30,
    }}

    animate={{
      opacity: 1,
      y: 0,
    }}

    transition={{
      delay: 0.2,
      duration: 0.6,
    }}

    className="block"
  >
    Building
  </motion.span>

  <motion.span
    initial={{
      opacity: 0,
      y: 30,
    }}

    animate={{
      opacity: 1,
      y: 0,
    }}

    transition={{
      delay: 0.4,
      duration: 0.6,
    }}

    className="block"
  >
    futuristic web
  </motion.span>

  <motion.span
    initial={{
      opacity: 0,
      y: 30,
    }}

    animate={{
      opacity: 1,
      y: 0,
    }}

    transition={{
      delay: 0.6,
      duration: 0.6,
    }}

    className="block"
  >
    experiences.
  </motion.span>

</motion.h1>

          <p
            className="
              mt-6
              text-slate-300
              leading-relaxed
              max-w-xl
            "
          >
            I build modern and production-grade
            frontend applications using React,
            TypeScript, Tailwind CSS and advanced
            UI animation systems.
          </p>

          <div
            className="
              flex
              flex-col
              sm:flex-row
              items-start
              sm:items-center
              gap-4
              mt-8
            "
          >
            <GlowButton primary>
              View Projects
            </GlowButton>

            <GlowButton>
              Download Resume
            </GlowButton>
          </div>

        </motion.div>
      </section>

      <AboutSection />

<SectionDivider />

<SkillsSection />

<SectionDivider />

<ProjectsSection />

<SectionDivider />

<ExperienceSection />

<SectionDivider />

<ContactSection />

      <ExperienceSection />

      <ContactSection />

      <Footer />

    </MainLayout>
  )
}

export default Home