import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      className="relative h-[600px] bg-cover bg-center"
      style={{ backgroundImage: "url(/images/hero-background.jpg)" }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            PRECISION HEAT,
            <br />
            METAL EXCELLENCE
            <br />
            BEST PERFORMANCE
          </h1>
          <p className="text-xl mb-8 text-gray-200">
            Delivering advanced heat treatment solutions engineered
            <br />
            for strength, consistency, and reliability.
          </p>
          <div className="flex gap-4">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
              Explore Our Services
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black px-8 py-3 bg-transparent"
            >
              Get In Touch
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
