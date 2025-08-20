import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ProjectsSection from "@/components/projects-section"
import CoursesStaticSection from "@/components/courses-section-static"
import InternshipsStaticSection from "@/components/internships-section-static"
import Footer from "@/components/footer"
import CustomCursor from "@/components/custom-cursor"
import ScrollAnimations from "@/components/scroll-animations"
import FloatingElements from "@/components/floating-elements"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 relative">
      <CustomCursor />
      <FloatingElements />
      <ScrollAnimations />

      <Navigation />

      <section id="home">
        <HeroSection />
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section id="projects">
        <ProjectsSection />
      </section>

      <section id="courses">
        <CoursesStaticSection />
      </section>

      <section id="internships">
        <InternshipsStaticSection />
      </section>

      <Footer />
    </main>
  )
}
