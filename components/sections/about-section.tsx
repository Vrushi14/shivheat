import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="/industrial-heat-treatment-equipment-with-circular-.png"
              alt="Heat treatment equipment"
              width={500}
              height={400}
              className="rounded-lg"
            />
          </div>
          <div>
            <div className="text-sm text-red-600 font-medium mb-2">ABOUT SHIV HEAT TECH BHARAT PVT LTD</div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Engineering Excellence
              <br />
              in Heat Treatment
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              With over two decades of excellence, Shiv Heat tech Bharat Pvt Ltd is a trusted name in the field of
              metallurgical and heat treatment. Based in Gujarat, we specialize in providing premium quality Vacuum Heat
              Treatment, process and services across industries – from automotive and aerospace to defence and heavy
              engineering.
            </p>

            <div className="mb-8">
              <h3 className="font-bold text-gray-900 mb-4">WHY CHOOSE US?</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  State-of-the-art facilities
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  ISO certified processes
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Skilled technical team
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Quick turnaround and reliable delivery
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Tailored solutions for diverse steel grades and components
                </li>
              </ul>
            </div>

            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 bg-transparent">
              READ MORE ABOUT US
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
