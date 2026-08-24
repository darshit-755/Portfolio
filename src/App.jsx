import React from "react"
import { Navbar } from "./components/sections/Navbar"
import { HeroSection } from "./components/sections/HeroSection"
import { AboutSection } from "./components/sections/AboutSection"
import { ProjectsSection } from "./components/sections/ProjectsSection"
import { ContactSection } from "./components/sections/ContactSection"
import { Footer } from "./components/sections/Footer"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
