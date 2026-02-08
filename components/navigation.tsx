"use client"

import { useState } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { GlassFilter } from "@/components/ui/glass-filter"

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
]

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const [isCollapsed, setIsCollapsed] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    if (latest > 100 && latest > previous) {
      setIsCollapsed(true)
    } else {
      setIsCollapsed(false)
    }
  })

  return (
    <>
      <GlassFilter />
      <motion.header
        initial={{ opacity: 0, y: -20, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-none"
      >
        <motion.nav
          layout
          initial={false}
          animate={{
            width: isCollapsed ? "auto" : "auto",
            gap: isCollapsed ? "8px" : "8px",
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 25,
          }}
          className="relative flex items-center justify-between px-2 py-2 rounded-full pointer-events-auto overflow-hidden text-foreground"
          style={{
            boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          {/* Glass Layers */}
          <div
            className="absolute inset-0 z-0 overflow-hidden rounded-inherit"
            style={{
              backdropFilter: "blur(3px)",
              filter: "url(#glass-distortion)",
              isolation: "isolate",
            }}
          />
          <div
            className="absolute inset-0 z-10 rounded-inherit"
            style={{ background: "rgba(255, 255, 255, 0.45)" }}
          />
          <div
            className="absolute inset-0 z-20 rounded-inherit overflow-hidden"
            style={{
              boxShadow:
                "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5)",
            }}
          />

          {/* Content (Z-30 to sit above layers) */}
          <div className="relative z-30 flex items-center justify-between gap-2 w-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group px-2">
              <div className="w-8 h-8 rounded-full overflow-hidden relative border border-border/50">
                <Image
                  src="/images/avatar.png"
                  alt="Nagesh"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-medium tracking-tight group-hover:scale-105 transition-transform duration-200">
                Nagesh
              </span>
            </Link>

            {/* Desktop Nav Links - Hidden when collapsed */}
            <AnimatePresence mode="popLayout">
              {!isCollapsed && (
                <motion.ul
                  initial={{ opacity: 0, scale: 0.9, display: "none" }}
                  animate={{ opacity: 1, scale: 1, display: "flex" }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
                  className="hidden md:flex items-center gap-1 bg-white/40 rounded-full px-2 py-1"
                >
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-all duration-200 rounded-full hover:bg-white/50"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            {/* Contact Button / Menu Icon */}
            <div className="flex items-center pl-2">
              <AnimatePresence mode="wait">
                {!isCollapsed ? (
                  <motion.div
                    key="contact-btn"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <Link
                      href="#contact"
                      className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white hover:bg-black/90 transition-colors shadow-sm"
                    >
                      <span className="text-xs font-bold">Contact</span>
                    </Link>
                  </motion.div>
                ) : (
                  <motion.button
                    key="menu-btn"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="hidden md:flex p-2 hover:bg-black/5 rounded-full transition-colors"
                  >
                    <Menu size={20} />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Mobile Toggle (Always visible on mobile) */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-3 hover:bg-black/5 rounded-full transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-background md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-medium hover:text-foreground/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border mt-8"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium">Available for Inquiries</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
