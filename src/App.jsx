import React from "react"
import { Navbar } from "./components/sections/Navbar"
import { HeroSection } from "./components/sections/HeroSection"
import { ProjectsSection } from "./components/sections/ProjectsSection"
import { ExperienceSection } from "./components/sections/ExperienceSection"
import { SkillsSection } from "./components/sections/SkillsSection"
import { ContactSection } from "./components/sections/ContactSection"
import { Footer } from "./components/sections/Footer"

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
