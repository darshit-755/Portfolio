import React from "react"

const skillGroups = [
  {
    title: "Languages & Frontend",
    items: "JavaScript (ES6+), Java, SQL, HTML5, CSS3, React.js, Redux Toolkit, React Query, React Router, Tailwind CSS, Ant Design, Vite, Axios, Recharts",
  },
  {
    title: "Backend & Databases",
    items: "Node.js, Express.js, REST APIs, Socket.io, JWT, RBAC, Node-cron, Bcrypt, Multer, Nodemailer, MongoDB, Mongoose, MongoDB Atlas, MySQL, Redis",
  },
  {
    title: "Integrations",
    items: "Baileys, WhatsApp Cloud API, Razorpay, Google OAuth 2.0, IndiaMART API, Cloudinary, Webhooks",
  },
  {
    title: "Cloud & Server Administration",
    items: "Oracle Cloud VPS, Ubuntu, Nginx, PM2, Docker, Docker Compose, Certbot, Fail2Ban, Git, GitHub, Postman",
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 border-b border-[#e7e5e4]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#78716c]">
              Technical Skills
            </h2>
          </div>

          <div className="md:col-span-9 grid sm:grid-cols-2 gap-x-12 gap-y-8 border-t border-[#e7e5e4] pt-8">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-[15px] font-medium text-[#141413] mb-2">{group.title}</h3>
                <p className="text-[14px] text-[#57534e] leading-relaxed">{group.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
