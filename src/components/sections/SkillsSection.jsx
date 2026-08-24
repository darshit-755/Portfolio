import React from "react"
import { motion } from "framer-motion"
import { Code2, Database, Layout, Server, Settings, Terminal } from "lucide-react"

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="text-[#2dd4a8]" size={20} />,
    skills: ["React.js", "Redux Toolkit", "Tailwind CSS", "Ant Design", "HTML5", "CSS3"]
  },
  {
    title: "Backend Development",
    icon: <Server className="text-[#2dd4a8]" size={20} />,
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC", "Socket.io"]
  },
  {
    title: "Databases",
    icon: <Database className="text-[#2dd4a8]" size={20} />,
    skills: ["MongoDB", "MySQL"]
  },
  {
    title: "Languages",
    icon: <Code2 className="text-[#2dd4a8]" size={20} />,
    skills: ["JavaScript", "HTML5", "CSS3", "C", "C++"]
  },
  {
    title: "Tools & DevOps",
    icon: <Settings className="text-[#2dd4a8]" size={20} />,
    skills: ["Git", "GitHub", "Postman", "Vite", "Vercel", "Render"]
  },
  {
    title: "Core Concepts",
    icon: <Terminal className="text-[#2dd4a8]" size={20} />,
    skills: ["Data Structures", "Algorithms", "OOP", "MVC Pattern", "System Design"]
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2dd4a8]/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-2 justify-center">
            <span className="h-[1px] w-8 bg-[#2dd4a8]"></span>
            <p className="text-sm tracking-widest text-[#2dd4a8] uppercase font-semibold">Abilities</p>
            <span className="h-[1px] w-8 bg-[#2dd4a8]"></span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-[#e4e4e7]">Tech Stack.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#161922] border border-[#27272a] rounded-3xl p-6 hover:border-[#2dd4a8]/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-[#2dd4a8]/10 border border-[#2dd4a8]/20">
                  {category.icon}
                </div>
                <h3 className="font-bold text-[#e4e4e7]">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#0f1117] border border-[#27272a] text-[#a1a1aa] hover:text-[#e4e4e7] hover:border-[#2dd4a8]/50 transition-colors"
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
