import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AboutSection } from "@/components/sections/about-section"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-8">About Shiv Heat Tech</h1>
          <p className="text-center text-gray-600 mb-12">Learn more about our company and expertise</p>
        </div>
      </div>
      <AboutSection />
      <Footer />
    </div>
  )
}
