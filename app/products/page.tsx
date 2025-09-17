// import { Header } from "@/components/layout/header"
// import { Footer } from "@/components/layout/footer"
// import Image from "next/image"

// const products = [
//   {
//     id: 1,
//     name: "Aluminium Extrusion Dies",
//     image: "/aluminium-extrusion-dies.png",
//   },
//   {
//     id: 2,
//     name: "PDC Dies",
//     image: "/pdc-dies.png",
//   },
//   {
//     id: 3,
//     name: "Dies",
//     image: "/pulverising-disc.png",
//   },
//   {
//     id: 4,
//     name: "Dies",
//     image: "/dies.png",
//   },
//   {
//     id: 5,
//     name: "Moulds",
//     image: "/moulds.png",
//   },
//   {
//     id: 6,
//     name: "Pellet Dies",
//     image: "/pellet-dies.png",
//   },
//   {
//     id: 7,
//     name: "PDC Dies",
//     image: "/pdc-dies-2.png",
//   },
//   {
//     id: 8,
//     name: "Surgical Tools",
//     image: "/surgical-tools.png",
//   },
//   {
//     id: 9,
//     name: "HSS Tools & Cutters Dies",
//     image: "/hss-cutters-dies.png",
//   },
// ]

// export default function ProductsPage() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Header />

//       {/* Hero Section */}
//       <section className="relative h-96 bg-slate-900 flex items-center justify-center">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage: "url('/images/shivhero.png')",
//           }}
//         />
//         <div className="absolute inset-0 bg-slate-900/60" />
//          <div className="relative container lg:max-w-[90rem]  z-10 w-full">
//           <h1 className="  font-medium   text-left text-[4rem] text-white leading-20  ">PRODUCTS</h1>
//         </div>
//       </section>

//       {/* Company Introduction */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto md:px-10 ">
//           <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-4">Shiv Heat-Tech (Bharat) Pvt Ltd</h2>
//           <p className="text-[#444444] text-[1rem] leading-relaxed mb-6">
//             We are specialized in a wide range of vacuum heat treatment processes that helps to enhance the mechanical
//             properties of metals. All processes adhere to relevant international standards, ensuring superior quality
//             and performance. Shiv Heat-Tech (Bharat) Pvt Ltd also caters to a diverse range of unique & specialized
//             products that demand precision and expertise in vacuum heat treatment such as:
//           </p>
//         </div>
//       </section>

//       {/* Products Grid */}
//       <section className="pb-40 bg-white">
//         <div className="container mx-auto md:px-10 ">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {products.map((product) => (
//               <div
//                 key={product.id}
//                 className="bg-white border border-[#DEDEDE]  overflow-hidden shadow-sm hover:shadow-md transition-shadow"
//               >
//                 <div className=" w-[450px] h-[380px]  relative ">
//                   <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className=" p-4 object-contain" />
//                 </div>
//                 <div className="bg-[#DEDEDE] px-8 py-6">
//                   <h3 className="text-center text-2xl text-gray-900 ">{product.name}</h3>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   )
// }

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Image from "next/image"

const products = [
  { id: 1, name: "Aluminium Extrusion Dies", image: "/aluminium-extrusion-dies.png" },
  { id: 2, name: "PDC Dies", image: "/pdc-dies.png" },
  { id: 3, name: "Dies", image: "/pulverising-disc.png" },
  { id: 4, name: "Dies", image: "/dies.png" },
  { id: 5, name: "Moulds", image: "/moulds.png" },
  { id: 6, name: "Pellet Dies", image: "/pellet-dies.png" },
  { id: 7, name: "PDC Dies", image: "/pdc-dies-2.png" },
  { id: 8, name: "Surgical Tools", image: "/surgical-tools.png" },
  { id: 9, name: "HSS Tools & Cutters Dies", image: "/hss-cutters-dies.png" },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/shivhero.png')" }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8">
          <h1 className="font-medium text-left text-3xl md:text-5xl lg:text-[4rem] text-white leading-tight lg:leading-[5rem]">
            PRODUCTS
          </h1>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-10">
          <h2 className="text-2xl md:text-3xl lg:text-[2.8125rem] font-bold text-[#000000] mb-4">
            Shiv Heat-Tech (Bharat) Pvt Ltd
          </h2>
          <p className="text-[#444444] text-base md:text-lg leading-relaxed mb-6">
            We are specialized in a wide range of vacuum heat treatment processes that helps to enhance the mechanical
            properties of metals. All processes adhere to relevant international standards, ensuring superior quality
            and performance. Shiv Heat-Tech (Bharat) Pvt Ltd also caters to a diverse range of unique & specialized
            products that demand precision and expertise in vacuum heat treatment such as:
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-20 md:pb-40 bg-white">
        <div className="container mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#DEDEDE] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Make image container responsive */}
                <div className="relative w-full h-56 sm:h-72 md:h-80 lg:w-[450px] lg:h-[380px] mx-auto">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="p-4 object-contain"
                  />
                </div>
                <div className="bg-[#DEDEDE] px-4 md:px-8 py-4 md:py-6">
                  <h3 className="text-center text-lg md:text-xl lg:text-2xl text-gray-900">{product.name}</h3>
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
