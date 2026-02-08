"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Hero3DCard } from "./hero-3d-card"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-5 md:px-10 lg:px-20">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Text content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border/60 shadow-sm backdrop-blur-sm mb-8"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <span className="text-sm font-medium">Available for Inquiries</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.8,
                delay: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                <span className="block text-balance">Modern Cinema</span>
                <span className="block text-foreground/40">Perhaps Today</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-lg md:text-xl text-foreground/60 max-w-lg leading-relaxed mb-10"
            >
              Hi, I&apos;m <span className="font-semibold text-foreground">Nagesh</span> — a videographer & cinematographer
              based in Rajasthan, India. I create cinematic videos, reels, and brand films.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 1.0,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-foreground text-background rounded-full font-medium text-base hover:bg-foreground/90 transition-colors duration-200"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden relative border border-background/20">
                  <Image
                    src="/images/avatar.png"
                    alt="Nagesh"
                    fill
                    className="object-cover"
                  />
                </div>
                <span>Send me a message</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right side - 3D Card */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <Hero3DCard>
              <div
                className="relative w-[300px] h-[380px] sm:w-[380px] sm:h-[480px] md:w-[420px] md:h-[520px] rounded-2xl overflow-hidden"
                style={{
                  filter: "drop-shadow(-20px 30px 60px rgba(0, 0, 0, 0.25))",
                }}
              >
                {/* Hero Image */}
                <div className="absolute inset-0 bg-neutral-100">
                  <Image
                    src="/images/hero-portrait.png"
                    alt="Nagesh Portrait"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Decorative content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                  <span className="text-white/80 text-sm font-medium tracking-wide">NAGESH</span>
                </div>

                {/* Subtle inner shadow for depth */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05)",
                  }}
                />

                {/* Shine effect overlay */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background: "linear-gradient(135deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%)",
                  }}
                />
              </div>
            </Hero3DCard>
          </div>
        </div>
      </div>
    </section>
  )
}
