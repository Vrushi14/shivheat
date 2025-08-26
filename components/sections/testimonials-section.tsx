import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-sm text-red-600 font-medium mb-2">TESTIMONIALS</div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Proven Results.
            <br />
            Real Feedback.
          </h2>
          <p className="text-gray-600 mb-12">
            Hear from the directors and engineers who rely on Shiv Heat Tech for precision, performance, and
            consistency.
          </p>

          <Card className="bg-white border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <Image
                    src="/testimonial-avatar.png"
                    alt="Ravi Patel"
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-gray-900">Ravi Patel</h4>
                      <p className="text-gray-600 text-sm">Director at Tandem Pvt Ltd</p>
                    </div>
                    <div className="text-red-600 font-bold">Tandem</div>
                  </div>
                  <blockquote className="text-lg text-gray-900 mb-4">
                    "Exceptional quality and reliability every time."
                  </blockquote>
                  <p className="text-gray-600 leading-relaxed">
                    "We've been working with Shiv Heat Tech for over five years, and their consistency in quality and
                    turnaround time is unmatched. Their vacuum hardening and stress-relieving processes have
                    significantly improved the performance of our precision components. A truly dependable partner in
                    our supply chain."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testimonial dots */}
          <div className="flex justify-center mt-8 gap-2">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
