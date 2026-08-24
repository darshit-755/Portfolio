import React from "react"
import { motion } from "framer-motion"
import { Briefcase, Calendar, MapPin } from "lucide-react"

const experience = {
  role: "MERN Stack Developer Intern",
  company: "UMID Infotech",
  period: "Jan 2026 – Jun 2026",
  location: "Remote",
  bullets: [
    "Built and maintained MERN-based web modules using React.js, Express.js, and MongoDB in an Agile workflow.",
    "Contributed to a backend architecture comprising 100+ REST API endpoints across 30+ application modules.",
    "Implemented JWT authentication and RBAC, enforcing role-specific data access controls across 40+ protected routes.",
    "Improved frontend component reusability and UI responsiveness using React.js and Tailwind CSS across diverse screens.",
    "Collaborated through Git/GitHub using feature branches, pull requests, and code reviews for iterative feature delivery.",
  ],
}

const education = {
  degree: "B.E. in Computer Engineering",
  school: "Government Engineering College (GEC), Rajkot",
  year: "2022 – 2026",
  cgpa: "7.72 / 10",
  coursework: ["Data Structures & Algorithms", "DBMS", "OOP", "Web Technologies"],
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-3">Background</p>
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Experience & Education</h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Experience - takes more space */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-6 md:p-8">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase size={16} className="text-primary" />
                    <span className="text-xs uppercase tracking-wider text-primary font-medium">Work Experience</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground font-heading">{experience.role}</h3>
                  <p className="text-muted-foreground font-medium mt-1">{experience.company}</p>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    {experience.period}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin size={13} />
                    {experience.location}
                  </div>
                </div>
              </div>

              <ul className="space-y-3">
                {experience.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="text-primary mt-1.5 shrink-0">
                      <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><rect width="6" height="6" rx="1" /></svg>
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Education - sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-6 md:p-8 h-full">
              <div className="flex items-center gap-2 mb-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <span className="text-xs uppercase tracking-wider text-primary font-medium">Education</span>
              </div>
              <h3 className="text-lg font-bold text-foreground font-heading mb-1">{education.degree}</h3>
              <p className="text-sm text-muted-foreground mb-1">{education.school}</p>
              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-6">
                <span>{education.year}</span>
                <span className="text-border">•</span>
                <span>CGPA: {education.cgpa}</span>
              </div>

              <div className="pt-6 border-t border-border/50">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Key Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span key={course} className="text-xs px-3 py-1.5 rounded-md bg-accent border border-border/50 text-muted-foreground">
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
