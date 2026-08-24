import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/Card"
import { ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa6"

export function ProjectsSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with Next.js, Stripe integration, and a Sanity CMS backend.",
      tech: ["Next.js", "Tailwind", "Stripe"],
      github: "#",
      live: "#",
    },
    {
      title: "Task Management App",
      description: "A drag-and-drop Kanban board application featuring real-time updates and collaborative workspaces.",
      tech: ["React", "Firebase", "Zustand"],
      github: "#",
      live: "#",
    },
    {
      title: "AI Image Generator",
      description: "A web application utilizing OpenAI's DALL-E API to generate custom images based on text prompts.",
      tech: ["Vite", "OpenAI", "Node.js"],
      github: "#",
      live: "#",
    },
  ]

  return (
    <section id="projects" className="py-24 relative bg-accent/10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col group overflow-hidden">
                <div className="h-48 bg-accent relative overflow-hidden">
                  {/* Placeholder for project image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/60 backdrop-blur-sm gap-4">
                    <a href={project.github} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                      <FaGithub size={20} />
                    </a>
                    <a href={project.live} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                <CardContent className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm flex-grow mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-primary-foreground/80">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
