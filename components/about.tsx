"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-32 px-5 md:px-10 lg:px-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            style={{ y }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/about-portrait.png"
              alt="Nagesh with Camera"
              fill
              className="object-cover"
            />
            {/* Overlay gradient for better integration */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </motion.div>

          {/* Content */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="text-sm font-medium text-foreground/50 uppercase tracking-wider"
            >
              About Me
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-2 mb-8"
            >
              A modern cinema approach<br />to visual storytelling.
            </motion.h2>

            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                I picked up a camera to capture more than visuals — to capture <strong className="text-foreground">feeling</strong>.
                What began with short videos and edits grew into cinematic films, reels, and brand stories.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                I work across <strong className="text-foreground">videography, cinematography, and editing</strong>, always focused on
                telling honest, impactful stories. Being a modern cinema creator means blending creativity with intention.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                From cinematic portraits to fast-paced reels and brand campaigns, I aim to create work that stands out —
                <strong className="text-foreground">visuals that make people stop scrolling</strong>. Every frame matters. Every cut has purpose.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 pt-8 border-t border-border"
            >
              <p className="text-lg font-semibold text-foreground mb-2">Nagesh Singh</p>
              <p className="text-foreground/60">Videographer, Aspiring Filmmaker, Creative Cinematographer.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
