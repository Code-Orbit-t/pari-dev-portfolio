import AnimatedBackground from "@/components/effects/AnimatedBackground"
import Sidebar from "@/components/navigation/Sidebar"

import GlowEffect from "@/components/effects/GlowEffect"

import CustomCursor from "@/components/effects/CustomCursor"

type MainLayoutProps = {
  children: React.ReactNode
}

const MainLayout = ({
  children,
}: MainLayoutProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      
      {/* CURSOR */}
      <CustomCursor />

      {/* GLOW */}
      <GlowEffect />

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="relative z-10">
        {children}
      </main>

    </div>
  )
}

export default MainLayout