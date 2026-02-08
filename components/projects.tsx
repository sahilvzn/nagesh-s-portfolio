"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "Urban Dreamscapes",
    category: "Photo",
    image: null,
  },
  {
    id: 2,
    title: "Motion Stories",
    category: "Video",
    image: null,
  },
  {
    id: 3,
    title: "Portrait Series",
    category: "Photo",
    image: null,
  },
  {
    id: 4,
    title: "Brand Campaign",
    category: "Photo/Video",
    image: null,
  },
  {
    id: 5,
    title: "Documentary",
    category: "Video",
    image: null,
  },
  {
    id: 6,
    title: "Fashion Editorial",
    category: "Photo",
    image: null,
  },
  {
    id: 7,
    title: "Commercial Work",
    category: "Video",
    image: null,
  },
  {
    id: 8,
    title: "Travel Diaries",
    category: "Photo/Video",
    image: null,
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative aspect-[4/5] overflow-hidden rounded-xl cursor-pointer"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-foreground/10 to-foreground/20 transition-all duration-500 group-hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1.5 text-xs font-medium bg-background/90 backdrop-blur-sm rounded-full">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <h3 className="text-xl font-semibold text-background mb-2">{project.title}</h3>
        <div className="flex items-center gap-2 text-background/80 text-sm font-medium">
          <span>View Project</span>
          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
    </motion.div>
  )
}

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section id="work" className="py-24 md:py-32 px-5 md:px-10 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-foreground/50 uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-2">
            Latest Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-16"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-6 py-3 border border-border rounded-full hover:bg-foreground hover:text-background transition-all duration-300"
          >
            <span className="font-medium">View All Work</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
