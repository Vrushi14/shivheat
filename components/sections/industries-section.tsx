import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const industries = [
  {
    title: "HEAT TREATMENT FOR\nAUTOMOTIVE COMPONENTS",
    image: "/automotive-parts-gears-bearings.png",
    alt: "Automotive components",
    description:
      "We offer advanced heat treatment services for automotive parts such as gears, shafts, and fasteners to enhance durability, wear resistance, and fatigue life. Trusted by OEMs and tier-one suppliers across the Indian automotive industry.",
    question: "What automotive parts can be heat treated?",
    answer:
      "We specialize in hardening components such as camshafts, differential gears, drive shafts to meet performance demands.",
  },
  {
    title: "PRECISION THERMAL PROCESSING\nFOR AEROSPACE PARTS",
    image: "/commercial-airplane-sunset-aerospace.png",
    alt: "Aerospace industry",
    description:
      "Shiv Heat Tech provides high-precision vacuum and cryogenic treatment for aerospace components requiring exceptional strength, dimensional stability, tolerances, and structural integrity for critical parts. Ideal for turbines, landing gear, engine components, and aerospace fasteners.",
    question: "What aerospace components benefit from heat treatment?",
    answer:
      "Landing gear, structural fasteners, high-speed bearings are commonly treated to ensure flight reliability.",
  },
  {
    title: "INDUSTRIAL HEAT TREATMENT FOR\nHEAVY ENGINEERING",
    image: "/industrial-heavy-machinery-gears.png",
    alt: "Heavy engineering components",
    description:
      "We deliver robust thermal processing for large-scale components in the heavy engineering sector. Processes like vacuum hardening enhance wear resistance, structural stability and fatigue life. Perfect for industrial shafts, hydraulic parts, and machine bases.",
    question: "Which heavy engineering parts need thermal treatment?",
    answer:
      "Large gears and machine parts, and load-bearing frames benefit from normalized and stress-relieved treatments.",
  },
  {
    title: "HEAT TREATMENT SERVICES\nFOR RAILWAYS",
    image: "/modern-high-speed-train.png",
    alt: "Railway industry",
    description:
      "Our specialized treatments enhance the durability of railway components operating under extreme stress. Processes like induction hardening and tempering improve toughness and wear resistance, crucial for brake discs, couplings, brake pads, and rolling stock axles/wheels.",
    question: "What railway parts are typically heat treated?",
    answer:
      "Axles, wheels, shafts, and coupling components require heat treatment to withstand high load cycles and abrasion.",
  },
  {
    title: "CORROSION-RESISTANT HEAT\nTREATMENT FOR OIL & GAS",
    image: "/offshore-oil-rig-sunset.png",
    alt: "Oil and gas industry",
    description:
      "We provide thermal solutions for oilfield equipment exposed to harsh pressure, salt, and corrosive conditions. Vacuum and cryogenic treatments improve corrosion resistance and mechanical properties. Suitable for valves, drilling tools, couplings, and wellhead components.",
    question: "How does heat treatment help in oil and gas?",
    answer:
      "Corrosion resistance and corrosion resistance, extending the service life of downhole and surface equipment.",
  },
  {
    title: "TOOL & DIE HARDENING FOR MAXIMUM\nPERFORMANCE",
    image: "/precision-cutting-tools-dies.png",
    alt: "Precision tools and dies",
    description:
      "Our heat treatment processes improve the hardness, toughness, and wear resistance of precision tools and dies. Ideal for cutting tools, forging dies, stamping punches, and forming tools. Processes include vacuum hardening, tempering, and cryogenic stabilization.",
    question: "Why is heat treatment important for tooling?",
    answer:
      "It helps maintain edge sharpness, prevents cracking under stress, and ensures dimensional stability in specific use.",
  },
]

export function IndustriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="text-sm text-red-600 font-medium mb-2">INDUSTRIES WE SERVE</div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shaping the Core of Critical Components</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Shiv Heat tech Bharat Pvt Ltd provides solutions to leading manufacturers across sectors such as:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm whitespace-pre-line">{industry.title}</h3>
                <div className="mb-6">
                  <Image
                    src={industry.image || "/placeholder.svg"}
                    alt={industry.alt}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{industry.description}</p>
                <p className="font-medium text-gray-900 text-sm">{industry.question}</p>
                <p className="text-gray-600 text-sm">{industry.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
