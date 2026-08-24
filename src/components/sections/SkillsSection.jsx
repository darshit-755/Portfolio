import React from "react"
import { motion } from "framer-motion"

const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Redux Toolkit", "Tailwind CSS", "Vite", "Ant Design", "Axios", "React Query", "Recharts"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC", "Socket.io"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render"],
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures", "Algorithms", "OOP", "MVC", "State Management", "System Design", "Responsive Design"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative bg-surface/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-3">Toolkit</p>
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Technical Skills</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-500"
            >
              <h3 className="text-xs uppercase tracking-wider text-primary font-semibold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[13px] px-3 py-1.5 rounded-md bg-accent border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
