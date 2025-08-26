import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function ProductsSection() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Products Catered */}
          <Card className="bg-gray-800 border-gray-700 overflow-hidden">
            <div className="relative h-64">
              <Image
                src="/industrial-metal-parts-and-components.png"
                alt="Products catered"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-white px-3 py-1 text-sm font-medium text-gray-900">
                PRODUCTS CATERED
              </div>
            </div>
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-white mb-4">
                Products
                <br />
                Catered
              </h3>
            </CardContent>
          </Card>

          {/* Steel Grades */}
          <Card className="bg-gray-800 border-gray-700 overflow-hidden">
            <div className="relative h-64">
              <Image src="/steel-industrial-machinery-parts.png" alt="Steel grades" fill className="object-cover" />
              <div className="absolute top-4 left-4 bg-white px-3 py-1 text-sm font-medium text-gray-900">
                STEEL GRADES WE TREAT
              </div>
            </div>
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-white mb-4">
                Steel Grades
                <br />
                We Treat
              </h3>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
