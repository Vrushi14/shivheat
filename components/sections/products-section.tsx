// import { Card, CardContent } from "@/components/ui/card"
// import Image from "next/image"

// export function ProductsSection() {
//   return (
//     <section className="py-20 ">
//       <div className="container mx-auto px-4">
//         <div className="grid md:grid-cols-2 gap-8">
//           {/* Products Catered */}
//           <Card className=" py-0 rounded-[0rem] border-0 shadow-none ">
//             <div className="relative h-[500px] object-cover ">
//               <Image
//                 src="/industrial-metal-parts-and-components.png"
//                 alt="Products catered"
//                 height={688}
//                 width={600}
//                 // fill
//                 className="object-cover"
//               />
//               <div className="absolute top-0  shadow-none right-0 bg-white border-[#fff]  py-1 text-2xl font-medium text-[#666666] px-10">
//                 PRODUCTS CATERED
//               </div>
//             </div>
        
//           </Card>

//           {/* Steel Grades */}
//           <Card className=" py-0 rounded-[0rem] ">
//             <div className="relative h-[500px] object-cover ">
//               <Image
//                 src="/steel-industrial-machinery-parts.png"
//                 alt="Products catered"
//                 // height={600}
//                 // width={600}
//                 fill
//                 className="object-cover"
//               />
//               <div className="absolute top-0  right-0 bg-white border-[#fff]  py-1 text-2xl font-medium text-[#666666] px-10">
//                 STEEL GRADES WE TREAT
//               </div>
//             </div>
        
//           </Card>
//         </div>
//       </div>
//     </section>
//   )
// }

"use client";

import { Card } from "@/components/ui/card"
import Image from "next/image"
import { motion } from "framer-motion"

export function ProductsSection() {
  return (
    <motion.section 
      className="py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Products Catered */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Card className="py-0 rounded-none border-0 shadow-none overflow-hidden">
              <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
                <Image
                  src="/industrial-metal-parts-and-components.png"
                  alt="Products catered"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <motion.div 
                  className="absolute top-0 right-0 bg-white py-1 px-6 sm:px-10 text-lg sm:text-2xl font-medium text-[#666666]"
                  initial={{ x: 100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  PRODUCTS CATERED
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Steel Grades */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Card className="py-0 rounded-none border-0 shadow-none overflow-hidden">
              <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
                <Image
                  src="/steel-industrial-machinery-parts.png"
                  alt="Steel grades we treat"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <motion.div 
                  className="absolute top-0 right-0 bg-white py-1 px-6 sm:px-10 text-lg sm:text-2xl font-medium text-[#666666]"
                  initial={{ x: 100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  STEEL GRADES WE TREAT
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}
