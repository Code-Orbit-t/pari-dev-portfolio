import FloatingSidebar from "@/components/navigation/FloatingSidebar"
import ContactSection from "@/components/sections/ContactSection"
import ProjectsSection from "@/components/sections/ProjectsSection.tsx"
import SkillsSection from "@/components/sections/SkillsSection"
import GlowButton from "@/components/ui/GlowButton"
import { TypeAnimation } from "react-type-animation"
import Footer from "@/features/footer/Footer"
import AboutSection from "@/features/hero/AboutSection"
import { motion } from "framer-motion"
import MainLayout from "@/layouts/MainLayout"
import { fadeUp } from "@/utils/animations"

const Home = () => {
  return (
    <>
    {/* <FloatingSidebar /> */}
    <MainLayout>
      <section
        id="home"
        className="
          min-h-screen
          flex
          items-center
          justify-center
          px-6
        "
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="
            glass-card
            rounded-[30px]
            p-6 md:p-10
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

          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-7xl
              font-orbitron
              font-bold
              glow-text
              leading-tight
            "
          >
            Building
            <br />
            futuristic web
            <br />
            experiences.
          </h1>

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

          <div className="flex gap-4 mt-8">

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
       <SkillsSection />
       <ProjectsSection />
       <ContactSection />
       <Footer />
    </MainLayout>
   </> 
  )
}

export default Home