import React, { useState, useEffect, useRef, useCallback } from "react"
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { HiOutlineMail } from "react-icons/hi"
import { FiExternalLink } from "react-icons/fi"

/* ═══════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════ */

const SECTIONS = ["about", "experience", "projects"]

function useActiveSection() {
  const [active, setActive] = useState("about")
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: "-35% 0px -60% 0px" }
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      const h = document.documentElement
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100)
    }
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  return progress
}

/* ═══════════════════════════════════════════
   ANIMATED COMPONENTS
   ═══════════════════════════════════════════ */

function RevealText({ children, delay = 0, className = "" }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay, ease: [0.33, 1, 0.68, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  )
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.33, 1, 0.68, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function GlowCard({ children, className = "" }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMove = useCallback((e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (rect) setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative group rounded-lg border border-transparent p-5 -mx-5 transition-all duration-300 hover:border-[#1d3461]/80 hover:bg-[#112240]/40 ${className}`}
      style={{
        background: hovered
          ? `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, rgba(100,255,218,0.04), transparent 70%)`
          : undefined,
      }}
    >
      {children}
    </div>
  )
}

function StaggerTags({ tags, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })
  return (
    <div ref={ref} className="flex flex-wrap gap-2 mt-3">
      {tags.map((t, i) => (
        <motion.span
          key={t}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.3, delay: delay + i * 0.04, ease: "easeOut" }}
          className="text-[11px] font-medium font-mono px-3 py-1 rounded-full bg-[#64ffda]/10 text-[#64ffda]"
        >
          {t}
        </motion.span>
      ))}
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <h3 className="lg:hidden sticky top-0 z-20 -mx-6 mb-6 px-6 py-4 bg-[#0a192f]/80 backdrop-blur-md text-sm font-bold uppercase tracking-widest text-[#ccd6f6] border-b border-[#1d3461]/30">
      {children}
    </h3>
  )
}

function Highlight({ children }) {
  return <span className="text-[#ccd6f6] font-medium">{children}</span>
}

function InlineLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="link-underline text-[#ccd6f6] font-medium hover:text-[#64ffda] transition-colors"
    >
      {children}
    </a>
  )
}

/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */

function App() {
  const active = useActiveSection()
  const scrollProgress = useScrollProgress()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <div className="relative noise">
      {/* ── Scroll progress bar ── */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* ── Cursor spotlight (desktop only) ── */}
      <div
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity"
        style={{
          background: `radial-gradient(650px circle at ${mouse.x}px ${mouse.y}px, rgba(29,78,216,0.06), transparent 80%)`,
        }}
      />

      {/* ── Floating background orbs ── */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="orb-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#112240] opacity-60 blur-[100px]" />
        <div className="orb-2 absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#0f2d5e] opacity-40 blur-[120px]" />
        <div className="orb-3 absolute top-2/3 left-2/3 w-72 h-72 rounded-full bg-[#0d2847] opacity-50 blur-[90px]" />
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-20 lg:py-0 lg:flex lg:justify-between lg:gap-4">

        {/* ═══════════════════════════════════════
           LEFT: Sticky Sidebar
           ═══════════════════════════════════════ */}
        <header className="lg:sticky lg:top-0 lg:flex lg:flex-col lg:justify-between lg:max-h-screen lg:w-[48%] lg:py-24">
          <div>
            <RevealText>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#ccd6f6] leading-none">
                Darshit Parmar
              </h1>
            </RevealText>

            <RevealText delay={0.15}>
              <h2 className="mt-4 text-xl font-medium text-[#ccd6f6]">
                Full Stack Developer
              </h2>
            </RevealText>

            <RevealText delay={0.3}>
              <p className="mt-4 max-w-sm text-[#8892b0] leading-relaxed">
                I architect scalable MERN applications with clean APIs,
                real-time features, and interfaces people actually want to use.
              </p>
            </RevealText>

            {/* ── Navigation with animated indicator ── */}
            <nav className="hidden lg:block mt-16">
              <ul className="space-y-1">
                {SECTIONS.map((s) => {
                  const isActive = active === s
                  return (
                    <li key={s}>
                      <a href={`#${s}`} className="group flex items-center py-3">
                        <motion.span
                          className="mr-4 h-px bg-current"
                          animate={{ width: isActive ? 64 : 32, opacity: isActive ? 1 : 0.3 }}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          style={{ color: isActive ? "#ccd6f6" : "#334155" }}
                        />
                        <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${isActive ? "text-[#ccd6f6]" : "text-[#64748b] group-hover:text-[#ccd6f6]"}`}>
                          {s}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          {/* ── Social links ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 lg:mt-0 flex items-center gap-5"
          >
            {[
              { href: "https://github.com/darshit-755", icon: <FaGithub size={22} />, label: "GitHub" },
              { href: "https://linkedin.com/in/darshitparmar", icon: <FaLinkedinIn size={22} />, label: "LinkedIn" },
              { href: "mailto:darshit.parmar755@gmail.com", icon: <HiOutlineMail size={24} />, label: "Email" },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={s.label}
                className="text-[#64748b] hover:text-[#64ffda] transition-colors duration-300"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>
        </header>

        {/* ═══════════════════════════════════════
           RIGHT: Scrollable Content
           ═══════════════════════════════════════ */}
        <main className="lg:w-[52%] lg:py-24 pt-16 lg:pt-24">

          {/* ──────── ABOUT ──────── */}
          <section id="about" className="mb-28 scroll-mt-24">
            <SectionLabel>About</SectionLabel>
            <FadeIn>
              <p className="mb-4">
                I'm a full-stack developer who builds web applications with the{" "}
                <Highlight>MERN stack</Highlight>. Not the "watched a tutorial" kind —
                the kind where I've architected backends with{" "}
                <Highlight>100+ REST endpoints</Highlight> across{" "}
                <Highlight>30+ modules</Highlight> and shipped products that process
                real payments.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mb-4">
                During my time at{" "}
                <InlineLink href="#">UMID Infotech</InlineLink>, I implemented{" "}
                <Highlight>JWT authentication</Highlight> with role-based access control
                spanning <Highlight>40+ protected routes</Highlight>, working in an Agile
                environment with feature branches, PRs, and code reviews.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="mb-4">
                My most recent work includes a{" "}
                <InlineLink href="https://github.com/darshit-755">subscription management SaaS</InlineLink>{" "}
                with <Highlight>Razorpay webhooks</Highlight>, automated dunning, and
                WhatsApp notifications — and a{" "}
                <InlineLink href="https://multi-tenant-e-learning-platform.vercel.app">multi-tenant e-learning platform</InlineLink>{" "}
                with <Highlight>Google OAuth</Highlight> and tenant-scoped data isolation.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p>
                Technologies I've been working with recently:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 mt-4">
                {["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Redux Toolkit", "Tailwind CSS", "React Query", "Razorpay"].map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.04 }}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="text-[#64ffda] text-xs">▹</span>
                    <span>{t}</span>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </section>

          {/* ──────── EXPERIENCE ──────── */}
          <section id="experience" className="mb-28 scroll-mt-24">
            <SectionLabel>Experience</SectionLabel>

            <FadeIn>
              <GlowCard>
                <div className="sm:grid sm:grid-cols-8 sm:gap-4">
                  <div className="sm:col-span-2 mb-2 sm:mb-0">
                    <p className="text-xs font-mono text-[#64748b] mt-1">2026</p>
                    <p className="text-xs font-mono text-[#64748b]">Jan — Jun</p>
                  </div>
                  <div className="sm:col-span-6">
                    <h4 className="font-semibold text-[#ccd6f6] leading-tight group-hover:text-[#64ffda] transition-colors">
                      MERN Stack Developer · <span className="font-normal text-[#8892b0]">UMID Infotech</span>
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed">
                      Built MERN-based web modules in Agile sprints. Architected backend with 100+ REST API endpoints across 30+ modules.
                      Implemented JWT + RBAC on 40+ routes. Improved frontend reusability and responsiveness with React.js and Tailwind CSS.
                      Collaborated through Git feature branches, PRs, and code reviews.
                    </p>
                    <StaggerTags tags={["React.js", "Express.js", "MongoDB", "JWT", "RBAC", "Tailwind", "Git"]} />
                  </div>
                </div>
              </GlowCard>
            </FadeIn>

            <FadeIn delay={0.1}>
              <GlowCard className="mt-4">
                <div className="sm:grid sm:grid-cols-8 sm:gap-4">
                  <div className="sm:col-span-2 mb-2 sm:mb-0">
                    <p className="text-xs font-mono text-[#64748b] mt-1">2022 — 2026</p>
                  </div>
                  <div className="sm:col-span-6">
                    <h4 className="font-semibold text-[#ccd6f6] leading-tight group-hover:text-[#64ffda] transition-colors">
                      B.E. Computer Engineering · <span className="font-normal text-[#8892b0]">GEC Rajkot</span>
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed">
                      CGPA 7.72/10. Coursework in Data Structures & Algorithms, Database Management Systems,
                      Object-Oriented Programming, and Web Technologies.
                    </p>
                    <StaggerTags tags={["DSA", "Algorithms", "DBMS", "OOP", "Web Tech"]} delay={0.1} />
                  </div>
                </div>
              </GlowCard>
            </FadeIn>
          </section>

          {/* ──────── PROJECTS ──────── */}
          <section id="projects" className="mb-28 scroll-mt-24">
            <SectionLabel>Projects</SectionLabel>

            <FadeIn>
              <GlowCard>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h4 className="font-semibold text-[#ccd6f6] leading-tight group-hover:text-[#64ffda] transition-colors">
                    ZepoManage
                  </h4>
                  <div className="flex items-center gap-3 shrink-0">
                    <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-[#64ffda] transition-colors"><FaGithub size={17} /></a>
                  </div>
                </div>
                <p className="text-xs font-mono text-[#64748b] mb-3">Subscription Management SaaS</p>
                <p className="text-sm leading-relaxed">
                  Multi-portal subscription platform with automated dunning engine (Node-cron),
                  Razorpay payment webhooks with PDF invoice generation, WhatsApp API notifications,
                  real-time updates via Socket.io, and role-based analytics dashboards built with Recharts.
                  React Query handles server-state caching across the admin, staff, and client portals.
                </p>
                <StaggerTags tags={["MERN", "Socket.io", "Razorpay", "WhatsApp API", "React Query", "Node-cron", "Recharts"]} />
              </GlowCard>
            </FadeIn>

            <FadeIn delay={0.1}>
              <GlowCard className="mt-4">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h4 className="font-semibold text-[#ccd6f6] leading-tight group-hover:text-[#64ffda] transition-colors">
                    Multi-Tenant E-Learning Platform
                  </h4>
                  <div className="flex items-center gap-3 shrink-0">
                    <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-[#64ffda] transition-colors"><FaGithub size={17} /></a>
                    <a href="https://multi-tenant-e-learning-platform.vercel.app" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-[#64ffda] transition-colors"><FiExternalLink size={17} /></a>
                  </div>
                </div>
                <p className="text-xs font-mono text-[#64748b] mb-3">Academic Management System</p>
                <p className="text-sm leading-relaxed">
                  Multi-tenant architecture supporting Super Admin, Tenant, Tutor, and Student roles
                  with strict tenant-scoped data isolation. JWT + Google OAuth with middleware-enforced
                  RBAC. Automated class scheduling, attendance tracking, and email notifications.
                  Deployed as isolated services on Vercel and Render with environment-specific configs.
                </p>
                <StaggerTags tags={["React.js", "Node.js", "Express", "MongoDB", "JWT", "Google OAuth", "Tailwind"]} delay={0.1} />
              </GlowCard>
            </FadeIn>
          </section>

          {/* ──────── FOOTER ──────── */}
          <FadeIn>
            <footer className="pb-16 pt-8 border-t border-[#1d3461]/30">
              <p className="text-sm text-[#64748b] leading-relaxed">
                Coded in <Highlight>VS Code</Highlight>. Built with{" "}
                <InlineLink href="https://react.dev">React</InlineLink> and{" "}
                <InlineLink href="https://tailwindcss.com">Tailwind CSS</InlineLink>,
                deployed on <InlineLink href="https://vercel.com">Vercel</InlineLink>.
              </p>
            </footer>
          </FadeIn>

        </main>
      </div>
    </div>
  )
}

export default App
