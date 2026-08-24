import React from "react"
import { motion } from "framer-motion"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-medium text-[#888888] tracking-widest uppercase mb-2">Experience</h2>
        </motion.div>

        <div className="space-y-16">
          {/* Job */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row gap-4 md:gap-16"
          >
            <div className="md:w-32 shrink-0">
              <p className="font-mono text-xs text-[#666666] pt-1">2026</p>
            </div>
            
            <div>
              <h3 className="text-lg text-[#ededed] font-medium mb-1">MERN Stack Developer Intern</h3>
              <p className="text-[#888888] text-[15px] mb-6">UMID Infotech</p>

              <div className="space-y-4">
                {[
                  "Built and maintained MERN-based web modules in an Agile workflow across React.js, Express.js, and MongoDB.",
                  "Contributed to a backend architecture with 100+ REST API endpoints across 30+ application modules.",
                  "Implemented JWT authentication and RBAC — role-specific data access controls across 40+ protected routes.",
                  "Improved frontend component reusability and responsive layouts using React.js and Tailwind CSS."
                ].map((point, i) => (
                  <p key={i} className="text-[14px] text-[#888888] leading-relaxed max-w-2xl">
                    {point}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row gap-4 md:gap-16 pt-16 border-t border-[#222222]"
          >
            <div className="md:w-32 shrink-0">
              <p className="font-mono text-xs text-[#666666] pt-1">2022 — 2026</p>
            </div>
            
            <div>
              <h3 className="text-lg text-[#ededed] font-medium mb-1">B.E. in Computer Engineering</h3>
              <p className="text-[#888888] text-[15px] mb-4">Government Engineering College, Rajkot (CGPA: 7.72)</p>
              <p className="text-[14px] text-[#888888] leading-relaxed max-w-2xl">
                Coursework: Data Structures, Algorithms, Database Management, Object-Oriented Programming, Web Technologies.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
