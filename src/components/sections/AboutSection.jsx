import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/Card"
import { Code2, Database, Layout, Smartphone } from "lucide-react"

export function AboutSection() {
  const skills = [
    { icon: <Layout className="h-6 w-6 text-primary" />, title: "Frontend", desc: "React, Vue, Tailwind" },
    { icon: <Database className="h-6 w-6 text-secondary" />, title: "Backend", desc: "Node.js, Python, PostgreSQL" },
    { icon: <Code2 className="h-6 w-6 text-primary" />, title: "Languages", desc: "JavaScript, TypeScript, Python" },
    { icon: <Smartphone className="h-6 w-6 text-secondary" />, title: "Mobile", desc: "React Native, Flutter" },
  ]

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold font-heading mb-4 text-foreground">
              Passionate about creating <span className="text-primary">impactful</span> solutions.
            </h3>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              With a background in both design and development, I bridge the gap between aesthetics and functionality. I enjoy solving complex problems and turning ideas into beautiful, intuitive interfaces.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying a good cup of coffee while reading about tech trends.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col items-start gap-4">
                    <div className="p-3 glass rounded-lg">
                      {skill.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">{skill.title}</h4>
                      <p className="text-sm text-muted-foreground">{skill.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
