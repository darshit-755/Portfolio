import React from "react"
import { motion } from "framer-motion"

const categories = [
  { label: "Languages", items: "JavaScript · HTML5 · CSS3" },
  { label: "Frontend", items: "React.js · Redux Toolkit · Tailwind CSS · Vite · Ant Design · Axios · React Query · Recharts" },
  { label: "Backend", items: "Node.js · Express.js · REST APIs · JWT · RBAC · Socket.io" },
  { label: "Databases", items: "MongoDB · MySQL" },
  { label: "Tools", items: "Git · GitHub · Postman · VS Code · Vercel · Render" },
  { label: "Concepts", items: "Data Structures · Algorithms · OOP · MVC · State Management · System Design" },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-[#e8734a] mb-3"
        >
          Stack
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold mb-16"
        >
          Tech I work with
        </motion.h2>

        <div className="space-y-0">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="border-t border-[#1e1e1e] py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-0"
            >
              <span className="font-mono text-xs text-[#555] w-28 shrink-0">{cat.label}</span>
              <span className="text-sm text-[#888]">{cat.items}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
