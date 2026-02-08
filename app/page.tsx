import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { Projects } from "@/components/projects"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { FAQ } from "@/components/faq"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { SmoothScrollProvider } from "@/components/smooth-scroll"
import { RevealOnScroll } from "@/components/reveal-on-scroll"

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="min-h-screen bg-background">
        <Navigation />
        <Hero />
        <RevealOnScroll>
          <Marquee />
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <Projects />
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <Services />
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <About />
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <FAQ />
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <CTA />
        </RevealOnScroll>
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
