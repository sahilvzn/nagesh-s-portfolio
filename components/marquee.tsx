"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const brands = [
  { name: "The Wellness Shop", src: "/images/logos/the-wellness-shop.png" },
  { name: "Imaraya Jewellery", src: "/images/logos/imaraya.png" },
  { name: "Jawa", src: "/images/logos/jawa.png" },
  { name: "Range Rover", src: "/images/logos/range-rover.png" },
  { name: "BMW", src: "/images/logos/bmw.png" },
]

export function Marquee() {
  return (
    <section className="py-16 border-y border-border overflow-hidden bg-background">
      <div className="flex flex-col gap-8">
        <p className="text-center text-sm font-medium text-foreground/50 uppercase tracking-wider">
          Trusted by many
        </p>
        <div className="relative">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-16 md:gap-24 whitespace-nowrap group hover:[animation-play-state:paused] items-center pr-16 md:pr-24"
          >
            {[...brands, ...brands, ...brands, ...brands].map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="relative h-16 w-40 md:h-24 md:w-56 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 flex items-center justify-center flex-shrink-0"
              >
                <Image
                  src={brand.src}
                  alt={brand.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
