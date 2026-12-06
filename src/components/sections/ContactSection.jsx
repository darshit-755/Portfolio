import React from "react"
import { ArrowUpRight } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#78716c]">
              Contact
            </h2>
          </div>

          <div className="md:col-span-9 border-t border-[#e7e5e4] pt-8">
            <h3 className="text-3xl font-serif text-[#141413] mb-4">
              Let's work together.
            </h3>
            <p className="text-[14px] text-[#57534e] leading-relaxed max-w-xl mb-8">
              Open to full-stack MERN roles, backend/API architecture work, and interesting product builds. Reach out directly by email or connect on GitHub and LinkedIn.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
              <a
                href="mailto:darshit.parmar755@gmail.com"
                className="inline-flex items-center gap-1 text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#15803d] hover:border-[#15803d] transition-colors"
              >
                darshit.parmar755@gmail.com <ArrowUpRight className="w-3.5 h-3.5" />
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
      </div>
    </section>
  )
}
