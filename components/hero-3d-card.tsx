"use client"

import React from "react"

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"

interface Hero3DCardProps {
  children: React.ReactNode
}

export function Hero3DCard({ children }: Hero3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  // Motion values for smooth interpolation
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Spring config for smooth movement
  const springConfig = { stiffness: 150, damping: 20 }
  
  // Transform mouse position to rotation with spring
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)

    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      ref={cardRef}
      className="relative"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative"
        initial={{
          opacity: 0,
          scale: 0.7,
          rotateX: 25,
          rotateY: -20,
          rotateZ: -5,
          z: -100,
          filter: "blur(20px)",
        }}
        animate={{
          opacity: 1,
          scale: 1,
          rotateX: 5,
          rotateY: -8,
          rotateZ: -2,
          z: 30,
          filter: "blur(0px)",
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        transition={{
          duration: 1.2,
          delay: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileHover={{
          z: 50,
          scale: 1.02,
          transition: { duration: 0.4 },
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
