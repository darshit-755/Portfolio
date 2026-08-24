import React from "react"
import { motion } from "framer-motion"
import { Briefcase, GraduationCap } from "lucide-react"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[#161922]/30 border-y border-[#27272a]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-8 bg-[#2dd4a8]"></span>
            <p className="text-sm tracking-widest text-[#2dd4a8] uppercase font-semibold">Background</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-[#e4e4e7]">Experience & Education.</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#161922] border border-[#27272a] rounded-3xl p-8"
          >
            <div className="flex items-center gap-4 mb-8 border-b border-[#27272a] pb-6">
              <div className="w-12 h-12 rounded-xl bg-[#2dd4a8]/10 flex items-center justify-center border border-[#2dd4a8]/20 text-[#2dd4a8]">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-[#e4e4e7]">Work Experience</h3>
              </div>
            </div>

            <div className="relative pl-6 border-l border-[#27272a]">
              <div className="absolute w-3 h-3 bg-[#2dd4a8] rounded-full -left-[6.5px] top-1 shadow-[0_0_10px_rgba(45,212,168,0.5)]" />
              
              <div className="mb-2">
                <h4 className="text-lg font-bold text-[#e4e4e7]">MERN Stack Developer Intern</h4>
                <p className="text-[#a1a1aa] text-sm mt-1">UMID Infotech • Remote</p>
                <p className="text-[#71717a] text-xs font-mono mt-1">Jan 2026 — Jun 2026</p>
              </div>

              <ul className="space-y-3 mt-6">
                {[
                  "Built and maintained MERN-based web modules in an Agile workflow across React.js, Express.js, and MongoDB.",
                  "Contributed to a backend architecture with 100+ REST API endpoints across 30+ application modules.",
                  "Implemented JWT authentication and RBAC — role-specific data access controls across 40+ protected routes.",
                  "Improved frontend component reusability and responsive layouts using React.js and Tailwind CSS.",
                  "Worked with Git/GitHub using feature branches, PRs, and code reviews for iterative delivery.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#a1a1aa] leading-relaxed">
                    <span className="text-[#2dd4a8] mt-1.5 shrink-0 text-[10px]">■</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#161922] border border-[#27272a] rounded-3xl p-8"
          >
            <div className="flex items-center gap-4 mb-8 border-b border-[#27272a] pb-6">
              <div className="w-12 h-12 rounded-xl bg-[#2dd4a8]/10 flex items-center justify-center border border-[#2dd4a8]/20 text-[#2dd4a8]">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-[#e4e4e7]">Education</h3>
              </div>
            </div>

            <div className="relative pl-6 border-l border-[#27272a]">
              <div className="absolute w-3 h-3 bg-[#2dd4a8] rounded-full -left-[6.5px] top-1 shadow-[0_0_10px_rgba(45,212,168,0.5)]" />
              
              <div className="mb-2">
                <h4 className="text-lg font-bold text-[#e4e4e7]">B.E. in Computer Engineering</h4>
                <p className="text-[#a1a1aa] text-sm mt-1">Government Engineering College, Rajkot</p>
                <p className="text-[#71717a] text-xs font-mono mt-1">2022 — 2026 • CGPA: 7.72</p>
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold text-[#e4e4e7] mb-3">Key Coursework:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Data Structures", "Algorithms", "Database Management", 
                    "Object-Oriented Programming", "Web Technologies"
                  ].map((course, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#0f1117] border border-[#27272a] text-[#a1a1aa]">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
