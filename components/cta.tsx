"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { ArrowRight, Mail } from "lucide-react"

export function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <section id="contact" className="py-24 md:py-32 px-5 md:px-10 lg:px-20">
      <div className="max-w-[1000px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -8 }}
          className="relative bg-foreground text-background rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden transition-shadow duration-300 hover:shadow-2xl"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-background to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-radial from-background to-transparent rounded-full blur-3xl" />
          </div>

          <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden relative border-4 border-background/20 flex-shrink-0"
            >
              <Image
                src="/images/avatar.png"
                alt="Nagesh"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4"
              >
                Let&apos;s create something beautiful together
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-background/70 text-lg mb-8"
              >
                I&apos;m always excited to work on new projects. Whether you have a clear vision or
                just an idea, let&apos;s talk.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center gap-4"
              >
                <a
                  href="mailto:nageshwithcamera@gmail.com"
                  className="group inline-flex items-center gap-3 px-6 py-3 bg-background text-foreground rounded-full font-medium hover:bg-background/90 transition-colors duration-200"
                >
                  <Mail size={18} />
                  <span>nageshwithcamera@gmail.com</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
                </a>
                <span className="text-background/50 text-sm">or</span>
                <a
                  href="#"
                  className="text-background/80 hover:text-background underline underline-offset-4 transition-colors duration-200"
                >
                  Book a call
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
