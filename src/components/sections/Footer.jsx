import React from "react"

export function Footer() {
  return (
    <footer className="py-12 border-t border-[#222222]">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[13px] text-[#666666]">
          © {new Date().getFullYear()} Darshit Parmar.
        </p>
        
        <p className="text-[13px] text-[#666666]">
          Based in India.
        </p>
      </div>
    </footer>
  )
}
