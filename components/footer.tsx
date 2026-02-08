"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Instagram } from "lucide-react"

const rotatingWords = ["create", "visualize", "capture", "inspire", "film"]

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/nageshwithcamera", label: "Instagram" },
]

const footerLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const legalLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
]

export function Footer() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="py-16 md:py-24 px-5 md:px-10 lg:px-20 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Left: Rotating Word */}
          <div className="flex flex-col">
            <p className="text-foreground/60 mb-2">Let&apos;s</p>
            <div className="h-12 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWordIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="block text-4xl md:text-5xl font-bold tracking-tight"
                >
                  {rotatingWords[currentWordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="text-foreground/60 mt-2">together.</p>
          </div>

          {/* Center: Email & Socials */}
          <div className="flex flex-col items-start md:items-center">
            <a
              href="mailto:nageshwithcamera@gmail.com"
              className="text-lg font-medium hover:text-foreground/70 transition-colors duration-200 mb-6 relative group"
            >
              nageshwithcamera@gmail.com
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-foreground group-hover:w-full transition-all duration-300" />
            </a>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right: Links */}
          <div className="flex flex-col items-start md:items-end">
            <nav className="flex flex-col items-start md:items-end gap-3 mb-6">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground/70 hover:text-foreground transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-foreground group-hover:w-full transition-all duration-250" />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden relative border border-border/50">
              <Image
                src="/images/avatar.png"
                alt="Nagesh"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-sm text-foreground/60">
              {new Date().getFullYear()} Nagesh Singh. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-foreground/50 hover:text-foreground/70 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
