"use client"

import React, { useRef } from "react"
import { motion, useInView } from "framer-motion"

interface RevealOnScrollProps {
    children: React.ReactNode
    className?: string
    width?: "fit-content" | "100%"
    delay?: number
    blurAmount?: number
    yOffset?: number
}

export function RevealOnScroll({
    children,
    className = "",
    width = "100%",
    delay = 0,
    blurAmount = 10,
    yOffset = 20,
}: RevealOnScrollProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    return (
        <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }} className={className}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: yOffset, filter: `blur(${blurAmount}px)` },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }} // Smooth ease-out
            >
                {children}
            </motion.div>
        </div>
    )
}
