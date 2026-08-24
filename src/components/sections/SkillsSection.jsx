import React from "react"
import { motion } from "framer-motion"

export function SkillsSection() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-medium text-[#888888] tracking-widest uppercase mb-2">Capabilities</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 border-t border-[#222222] pt-12">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="text-[#ededed] font-medium mb-4">Engineering</h3>
            <p className="text-[14px] text-[#888888] leading-relaxed">
              JavaScript, TypeScript, React.js, Redux Toolkit, Node.js, Express.js, MongoDB, MySQL, HTML5, CSS3, Tailwind CSS, Ant Design.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3 className="text-[#ededed] font-medium mb-4">Architecture & Systems</h3>
            <p className="text-[14px] text-[#888888] leading-relaxed">
              REST APIs, JWT, Role-Based Access Control (RBAC), Socket.io, System Design, MVC Pattern, Data Structures, Algorithms, OOP.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="text-[#ededed] font-medium mb-4">Tools & Platforms</h3>
            <p className="text-[14px] text-[#888888] leading-relaxed">
              Git, GitHub, Postman, Vite, Vercel, Render.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
