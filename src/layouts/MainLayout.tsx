import ScrollProgress from "@/components/navigation/ScrollProgress"
import ParticleBackground from "@/components/effects/ParticleBackground"
import GlowOrbs from "@/components/effects/GlowOrbs"
import CursorTrail from "@/components/effects/CursorTrail"
import MobileNavbar from "@/components/navigation/MobileNavbar"
import IntroLoader from "../components/loaders/IntroLoader"
import AnimatedBackground from "@/components/effects/AnimatedBackground"
import ThemeToggle from "@/components/ui/ThemeToggle"
import GlowEffect from "@/components/effects/GlowEffect"

import CustomCursor from "@/components/effects/CustomCursor"

import FloatingSidebar from "@/components/navigation/FloatingSidebar"

type MainLayoutProps = {
  children: React.ReactNode
}

const MainLayout = ({
  children,
}: MainLayoutProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden">

      <AnimatedBackground />
<ParticleBackground />
<GlowOrbs />
<IntroLoader />

      <CustomCursor />
      <CursorTrail />
      <GlowEffect />

      <FloatingSidebar />

      <MobileNavbar />

      <ScrollProgress />
      <ThemeToggle />
      <main className="relative z-10">
        {children}
      </main>

    </div>
  )
}

export default MainLayout