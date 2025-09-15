import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function ProductsSection() {
  return (
    <section className="py-20 ">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Products Catered */}
          <Card className=" py-0 rounded-[0rem] border-0 shadow-none ">
            <div className="relative h-[500px] object-cover ">
              <Image
                src="/industrial-metal-parts-and-components.png"
                alt="Products catered"
                // height={600}
                // width={600}
                fill
                className="object-cover"
              />
              <div className="absolute top-0  shadow-none right-0 bg-white border-[#fff]  py-1 text-2xl font-medium text-[#666666] px-10">
                PRODUCTS CATERED
              </div>
            </div>
        
          </Card>

          {/* Steel Grades */}
          <Card className=" py-0 rounded-[0rem] ">
            <div className="relative h-[500px] object-cover ">
              <Image
                src="/steel-industrial-machinery-parts.png"
                alt="Products catered"
                // height={600}
                // width={600}
                fill
                className="object-cover"
              />
              <div className="absolute top-0  right-0 bg-white border-[#fff]  py-1 text-2xl font-medium text-[#666666] px-10">
                STEEL GRADES WE TREAT
              </div>
            </div>
        
          </Card>
        </div>
      </div>
    </section>
  )
}
