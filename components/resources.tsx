"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

const resources = [
  {
    id: 1,
    title: "The Art of Visual Storytelling",
    category: "Guide",
    description: "A comprehensive guide to creating compelling narratives through imagery.",
    image: null,
  },
  {
    id: 2,
    title: "Color Grading Masterclass",
    category: "Tutorial",
    description: "Learn professional color grading techniques used in film and photography.",
    image: null,
  },
  {
    id: 3,
    title: "Lighting Essentials",
    category: "Resource",
    description: "Everything you need to know about lighting for photography and video.",
    image: null,
  },
]

export function Resources() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section id="resources" className="py-24 md:py-32 px-5 md:px-10 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
        >
          <div>
            <span className="text-sm font-medium text-foreground/50 uppercase tracking-wider">
              Learn
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-2">
              Resources
            </h2>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors duration-200"
          >
            <span className="font-medium">View all resources</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.article
              key={resource.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-xl overflow-hidden mb-6 bg-foreground/5">
                <div className="w-full h-full bg-gradient-to-br from-foreground/5 via-foreground/10 to-foreground/15 group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-sm font-medium text-foreground/50 uppercase tracking-wider">
                {resource.category}
              </span>
              <h3 className="text-xl font-semibold mt-2 mb-3 group-hover:text-foreground/70 transition-colors duration-200">
                <span className="relative">
                  {resource.title}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-foreground group-hover:w-full transition-all duration-300" />
                </span>
              </h3>
              <p className="text-foreground/60 leading-relaxed">
                {resource.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
