"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const allProjects = [
  {
    id: 1,
    title: "Urban Dreamscapes",
    category: "Photo",
    description: "Exploring the beauty of cityscapes through a cinematic lens",
    year: "2024",
  },
  {
    id: 2,
    title: "Motion Stories",
    category: "Video",
    description: "Documentary-style videography capturing authentic moments",
    year: "2024",
  },
  {
    id: 3,
    title: "Portrait Series",
    category: "Photo",
    description: "Intimate portraits that reveal the soul of the subject",
    year: "2024",
  },
  {
    id: 4,
    title: "Brand Campaign",
    category: "Photo/Video",
    description: "Full-scale brand campaign for luxury lifestyle brand",
    year: "2024",
  },
  {
    id: 5,
    title: "Documentary",
    category: "Video",
    description: "Behind the scenes of creative process and storytelling",
    year: "2023",
  },
  {
    id: 6,
    title: "Fashion Editorial",
    category: "Photo",
    description: "High-fashion editorial for international publications",
    year: "2023",
  },
  {
    id: 7,
    title: "Commercial Work",
    category: "Video",
    description: "Television and digital commercials for major brands",
    year: "2023",
  },
  {
    id: 8,
    title: "Travel Diaries",
    category: "Photo/Video",
    description: "Visual stories from around the world",
    year: "2023",
  },
  {
    id: 9,
    title: "Product Photography",
    category: "Photo",
    description: "Clean, minimalist product shots for e-commerce",
    year: "2023",
  },
  {
    id: 10,
    title: "Music Video",
    category: "Video",
    description: "Cinematic music videos for emerging artists",
    year: "2023",
  },
  {
    id: 11,
    title: "Architecture Series",
    category: "Photo",
    description: "Modern architecture through geometric perspectives",
    year: "2022",
  },
  {
    id: 12,
    title: "Event Coverage",
    category: "Photo/Video",
    description: "Live event documentation and highlight reels",
    year: "2022",
  },
]

const categories = ["All", "Photo", "Video", "Photo/Video"]

function ProjectCard({ project, index }: { project: typeof allProjects[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative aspect-[4/5] overflow-hidden rounded-xl cursor-pointer"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-foreground/10 to-foreground/20 transition-all duration-500 group-hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <span className="px-3 py-1.5 text-xs font-medium bg-background/90 backdrop-blur-sm rounded-full">
          {project.category}
        </span>
        <span className="px-3 py-1.5 text-xs font-medium bg-background/70 backdrop-blur-sm rounded-full">
          {project.year}
        </span>
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <h3 className="text-xl font-semibold text-background mb-1">{project.title}</h3>
        <p className="text-sm text-background/70 mb-3 line-clamp-2">{project.description}</p>
        <div className="flex items-center gap-2 text-background/90 text-sm font-medium">
          <span>View Project</span>
          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
    </motion.div>
  )
}

export function AllProjects() {
  const [activeFilter, setActiveFilter] = useState("All")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-5%" })

  const filteredProjects = activeFilter === "All" 
    ? allProjects 
    : allProjects.filter(p => p.category === activeFilter)

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 px-5 md:px-10 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <span className="text-sm font-medium text-foreground/50 uppercase tracking-wider">
            Portfolio
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-2">
            All Projects
          </h1>
          <p className="text-lg text-foreground/60 mt-4 max-w-2xl">
            A comprehensive collection of photography and videography work spanning various styles, brands, and creative visions.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category
                  ? "bg-foreground text-background"
                  : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-foreground/50 mt-12 text-center"
        >
          Showing {filteredProjects.length} of {allProjects.length} projects
        </motion.p>
      </div>
    </section>
  )
}
