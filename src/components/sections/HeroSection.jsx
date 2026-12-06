import React from "react"
import { ArrowUpRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="pt-20 pb-20 border-b border-[#e7e5e4]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#57534e] mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-[#15803d]" />
          <span>Ahmedabad, India · Available for opportunities</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-[4.5rem] text-[#141413] leading-[1.06] mb-8 font-serif max-w-4xl">
          Full stack developer building{" "}
          <span className="text-[#57534e] font-serif-italic">dependable systems.</span>
        </h1>

        <div className="grid md:grid-cols-12 gap-8 items-end pt-4">
          <p className="md:col-span-7 text-[#57534e] text-[15px] leading-relaxed">
            I'm Darshit Parmar, a Full Stack MERN Developer with 8+ months of experience
            building ERP, SaaS, and multi-tenant platforms, payment and WhatsApp
            integrations, and deploying on Linux cloud servers.
          </p>

          <div className="md:col-span-5 flex md:justify-end items-center gap-6 text-[13px] font-medium">
            <a
              href="mailto:darshit.parmar755@gmail.com"
              className="inline-flex items-center gap-1 text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#15803d] hover:border-[#15803d] transition-colors"
            >
              Email <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/darshit-755"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#57534e] hover:text-[#141413] transition-colors"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/darshit755"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#57534e] hover:text-[#141413] transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
