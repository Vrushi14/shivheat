// import { Header } from "@/components/layout/header"
// import { Footer } from "@/components/layout/footer"
// import { ServicesSection } from "@/components/sections/services-section"

// export default function ServicesPage() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Header />
//       <div className="py-20">
//         <div className="container mx-auto px-4">
//           <h1 className="text-4xl font-bold text-center mb-8">Our Services</h1>
//           <p className="text-center text-gray-600 mb-12">Comprehensive heat treatment solutions for all industries</p>
//         </div>
//       </div>
//       <ServicesSection />
//       <Footer />
//     </div>
//   )
// }


import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { ServicesSection } from "@/components/sections/services-section"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-slate-900 to-slate-700 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/industrial-heat-treatment-furnace-equipment-dark-b.jpg')",
          }}
        />
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold text-white tracking-wide">SERVICES</h1>
        </div>
      </section>

      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Heat Treatment Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive metallurgical solutions designed to enhance durability, strength, and performance across all
              industries
            </p>
          </div>
        </div>
      </div>

      <ServicesSection />
      <Footer />
    </div>
  )
}