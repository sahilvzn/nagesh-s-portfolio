"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Camera, Film, Palette, Lightbulb, Users, Zap } from "lucide-react"

const tools = [
  "DaVinci Resolve",
  "Adobe Premiere Pro",
  "Adobe Lightroom",
  "Adobe Photoshop",
]

const services = [
  {
    icon: Film,
    title: "Cinematography / Directing",
    description: "Cinematic video production with professional direction",
  },
  {
    icon: Lightbulb,
    title: "Creative Direction & Shot Planning",
    description: "Strategic shot planning to bring your vision to life",
  },
  {
    icon: Zap,
    title: "Video Editing & Motion Design",
    description: "Professional editing and dynamic motion graphics",
  },
  {
    icon: Palette,
    title: "Colour Grading & Look Building",
    description: "Expert color correction for a cohesive cinematic style",
  },
  {
    icon: Camera,
    title: "Photography & Retouching",
    description: "Professional photography with detailed post-processing",
  },
  {
    icon: Users,
    title: "Sound Design & Audio Polish",
    description: "High-quality audio design and mixing for impactful content",
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <section id="services" className="py-24 md:py-32 px-5 md:px-10 lg:px-20 bg-background-cream">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-foreground/50 uppercase tracking-wider">
            What I Do
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-2">
            Services that<br />shape your story.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Toolbox */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold mb-8">My Creative Toolbox</h3>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-background rounded-xl border border-border hover:border-foreground/20 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-foreground/5 flex items-center justify-center">
                    <span className="text-lg font-semibold text-foreground/40">
                      {tool.charAt(0)}
                    </span>
                  </div>
                  <span className="font-medium text-sm">{tool}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold mb-8">Services</h3>
            <div className="space-y-4">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="group flex items-start gap-4 p-4 rounded-xl hover:bg-background transition-colors duration-300 cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center flex-shrink-0 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 group-hover:translate-x-1 transition-transform duration-300">
                        {service.title}
                      </h4>
                      <p className="text-sm text-foreground/60">{service.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
