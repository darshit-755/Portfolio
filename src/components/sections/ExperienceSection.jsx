import React from "react"
import { motion } from "framer-motion"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-[#e8734a] mb-3"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold mb-16"
        >
          Where I've worked
        </motion.h2>

        {/* Job */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-[#1e1e1e] pt-8 pb-10"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg font-heading font-bold">MERN Stack Developer</h3>
              <p className="text-[#888] text-sm mt-1">
                UMID Infotech <span className="text-[#333] mx-2">·</span> Remote
              </p>
            </div>
            <p className="font-mono text-xs text-[#555]">Jan 2026 — Jun 2026</p>
          </div>

          <ul className="space-y-2.5 max-w-3xl">
            {[
              "Built and maintained MERN-based web modules in an Agile workflow across React.js, Express.js, and MongoDB.",
              "Contributed to a backend architecture with 100+ REST API endpoints across 30+ application modules.",
              "Implemented JWT authentication and RBAC — role-specific data access controls across 40+ protected routes.",
              "Improved frontend component reusability and responsive layouts using React.js and Tailwind CSS.",
              "Worked with Git/GitHub using feature branches, PRs, and code reviews for iterative delivery.",
            ].map((point, i) => (
              <li key={i} className="text-sm text-[#888] leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#333]">
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-[#1e1e1e] pt-8"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="text-lg font-heading font-bold">B.E. in Computer Engineering</h3>
              <p className="text-[#888] text-sm mt-1">
                Government Engineering College, Rajkot <span className="text-[#333] mx-2">·</span> CGPA 7.72
              </p>
            </div>
            <p className="font-mono text-xs text-[#555]">2022 — 2026</p>
          </div>
          <p className="text-sm text-[#666]">
            DSA, Algorithms, Database Management, Object-Oriented Programming, Web Technologies
          </p>
        </motion.div>
      </div>
    </section>
  )
}
