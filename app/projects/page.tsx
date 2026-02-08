import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SmoothScrollProvider } from "@/components/smooth-scroll"
import { AllProjects } from "@/components/all-projects"

export const metadata: Metadata = {
  title: "Projects | Gakuyen",
  description: "View all projects by Gakuyen - Photography and Videography portfolio showcasing creative work.",
}

export default function ProjectsPage() {
  return (
    <SmoothScrollProvider>
      <main className="min-h-screen bg-background">
        <Navigation />
        <AllProjects />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
