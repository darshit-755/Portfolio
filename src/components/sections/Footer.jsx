import React from "react"

export function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] py-6">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-xs text-[#555]">
          © {new Date().getFullYear()} Darshit Parmar
        </p>
        <p className="font-mono text-xs text-[#333]">
          Built with React + Tailwind
        </p>
      </div>
    </footer>
  )
}
