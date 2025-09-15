import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Aluminium Extrusion Dies",
    image: "/aluminium-extrusion-dies-industrial-metal-componen.jpg",
  },
  {
    id: 2,
    name: "PDC Dies",
    image: "/pdc-dies-industrial-cutting-tools.jpg",
  },
  {
    id: 3,
    name: "Dies",
    image: "/industrial-dies-metal-forming-tools.jpg",
  },
  {
    id: 4,
    name: "Dies",
    image: "/industrial-dies-manufacturing-tools.jpg",
  },
  {
    id: 5,
    name: "Moulds",
    image: "/industrial-moulds-manufacturing-equipment.jpg",
  },
  {
    id: 6,
    name: "Pellet Dies",
    image: "/pellet-dies-industrial-machinery-parts.jpg",
  },
  {
    id: 7,
    name: "PDC Dies",
    image: "/pdc-dies-drilling-equipment.jpg",
  },
  {
    id: 8,
    name: "Surgical Tools",
    image: "/surgical-tools-medical-instruments.jpg",
  },
  {
    id: 9,
    name: "HSS Tools & Cutters Dies",
    image: "/hss-tools-cutters-dies-industrial-cutting-equipmen.jpg",
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 bg-slate-900 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/shivhero.png')",
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
         <div className="relative z-10 w-full">
          <h1 className=" mx-28 font-medium  md:max-w-xl text-left text-[4rem] text-white leading-20  ">PRODUCTS</h1>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto md:px-10 max-w-7xl">
          <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-4">Shiv Heat-Tech (Bharat) Pvt Ltd</h2>
          <p className="text-[#444444] text-[1rem] leading-relaxed mb-6">
            We are specialized in a wide range of vacuum heat treatment processes that helps to enhance the mechanical
            properties of metals. All processes adhere to relevant international standards, ensuring superior quality
            and performance. Shiv Heat-Tech (Bharat) Pvt Ltd also caters to a diverse range of unique & specialized
            products that demand precision and expertise in vacuum heat treatment such as:
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-40 bg-white">
        <div className="container mx-auto md:px-10  max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#DEDEDE]  overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-square relative bg-gray-50">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>
                <div className="bg-[#DEDEDE] px-8 py-6">
                  <h3 className="text-center text-2xl text-gray-900 ">{product.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}