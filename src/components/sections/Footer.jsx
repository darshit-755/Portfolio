import React from "react"

export function Footer() {
  return (
    <footer className="border-t border-[#e7e5e4] py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#78716c]">
        <span>© {new Date().getFullYear()} Darshit Parmar</span>
        <span>Ahmedabad, Gujarat, India</span>
      </div>
    </footer>
  )
}
