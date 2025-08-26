import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Image from "next/image"

export function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="text-sm text-red-600 font-medium mb-2">OUR SERVICES</div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Comprehensive Heat
              <br />
              Treatment Solutions
            </h2>
          </div>
          <div>
            <p className="text-gray-600 leading-relaxed">
              We offer a full range of metallurgical services designed to enhance durability, strength, and
              metallurgical integrity.
            </p>
          </div>
        </div>

        {/* Service Tabs */}
        <div className="mt-12">
          <div className="flex flex-wrap border-b">
            <button className="px-8 py-4 bg-red-600 text-white font-medium">Vacuum Hardening</button>
            <button className="px-8 py-4 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200">
              Vacuum Tempering
            </button>
            <button className="px-8 py-4 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200">
              Stress Relieving
            </button>
            <button className="px-8 py-4 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200">Annealing</button>
          </div>

          {/* Service Content */}
          <div className="grid md:grid-cols-2 gap-12 py-12">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-gray-900">Vacuum Hardening</h3>
              <h4 className="text-xl text-gray-600 mb-6">High-Precision, Clean Heat Treatment</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Enhance wear resistance and dimensional accuracy with our advanced vacuum hardening process. Ideal for
                high-precision parts, this treatment delivers uniform hardness without oxidation – perfect for
                aerospace, die, and tool components.
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  No surface scaling or decarburization
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Minimal distortion, even in complex shapes
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  Ideal for low alloy tool steels
                </li>
              </ul>

              <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 bg-transparent">
                READ MORE
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div>
              <Image
                src="/metallic-industrial-components-with-geometric-patt.png"
                alt="Metal components"
                width={500}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
