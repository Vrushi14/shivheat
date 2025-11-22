// import { Button } from "@/components/ui/button"
// import { ChevronRight } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"

// export function AboutSection() {
//   return (
//     <section className="py-20">
//       <div className="container lg:max-w-7xl mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10  ">
//           <div className="bg-[#f5f5f5] border border-[#d9d9d9] " >
//             <Image
//               src="/about-machine.png"
//               alt="Heat treatment equipment"
//               width={552}
//               height={552}
//               className=""
//             />
//           </div>
//           <div>
            
//             <div className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.3rem] text-black font-bold mb-2">ABOUT SHIV HEAT TECH BHARAT PVT LTD</div>
//             <h2 className="text-5xl font-bold mb-6 tracking-normal leading-[3.5rem] text-gray-900">
//               Engineering Excellence
//               <br />
//               in Heat Treatment
//             </h2>
//             <p className="text-[#444444] text-sm  mb-6  leading-relaxed">
//               With over two decades of excellence, Shiv Heat tech Bharat Pvt Ltd is a trusted name in the field of
//               metallurgical and heat treatment. Based in Gujarat, we specialize in providing premium quality Vacuum Heat
//               Treatment, process and services across industries – from automotive and aerospace to defence and heavy
//               engineering.
//             </p>

//             <div className="mb-8">
//               <h3 className="font-bold text-gray-900 mb-4">WHY CHOOSE US?</h3>
//               <ul className="space-y-2">
//                 <li className="flex items-center text-gray-600">
//                   <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
//                   State-of-the-art facilities
//                 </li>
//                 <li className="flex items-center text-gray-600">
//                   <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
//                   ISO certified processes
//                 </li>
//                 <li className="flex items-center text-gray-600">
//                   <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
//                   Skilled technical team
//                 </li>
//                 <li className="flex items-center text-gray-600">
//                   <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
//                   Quick turnaround and reliable delivery
//                 </li>
//                 <li className="flex items-center text-gray-600">
//                   <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3  "></div>
//                   Tailored solutions for diverse steel grades and components
//                 </li>
//               </ul>
//             </div>

//             <button>
//         <Link 
//           href="/about"
//           className="border-[#666666] border px-5 py-3 text-black flex hover:bg-gray-100 bg-[#F5F5F5] font-medium text-sm"
//         >
//           READ MORE ABOUT US
//           <ChevronRight className="w-4 h-4 ml-2" />
//         </Link>
//       </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <motion.section 
      className="py-12 sm:py-16 lg:py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="container lg:max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* Wistia Video - Fixed on scroll for desktop */}
          <div className="md:sticky md:top-8 bg-[#f5f5f5] border border-[#d9d9d9] flex justify-center">
            <div className="w-full max-w-[400px] md:max-w-full aspect-video">
              <iframe
                src="https://fast.wistia.net/embed/iframe/5zyaz6evqq"
                allow="autoplay; fullscreen"
                allowTransparency={true}
                frameBorder="0"
                scrolling="no"
                className="w-full h-full rounded-lg"
              ></iframe>
              <script src="https://fast.wistia.net/assets/external/E-v1.js" async></script>
            </div>
          </div>

          {/* Content - Scrollable */}
          <div>
            <div className="text-xs sm:text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.3rem] text-black font-bold mb-2">
              ABOUT SHIV HEAT TECH BHARAT PVT. LTD.
            </div>

            <h2 className="font-bold text-gray-900 mb-4 sm:mb-6 tracking-normal 
                         text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                         leading-snug md:leading-[3rem] lg:leading-[3.5rem]">
              Engineering Excellence
              <br />
              in Heat Treatment
            </h2>

            <p className="text-[#444444] text-sm sm:text-base mb-6 leading-relaxed">
              With over two decades of excellence, Shiv Heat Tech Bharat Pvt. Ltd.
              is a trusted name in the field of metallurgy and heat treatment.
              Based in Gujarat, we specialize in providing premium-quality
              vacuum heat treatment processes and services across industries – 
              from automotive and aerospace to defence and heavy engineering.
            </p>

            <div className="mb-8">
              <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg">
                WHY CHOOSE US?
              </h3>
              <ul className="space-y-2">
                {[
                  "State-of-the-art facilities",
                  "ISO certified processes",
                  "Skilled technical team",
                  "Quick turnaround and reliable delivery times",
                  "Tailored solutions for a diverse range of steel grades and components",
                ].map((item, idx) => (
                  <li 
                    key={idx} 
                    className="flex items-start text-gray-600 text-sm sm:text-base"
                  >
                    <div className="w-2.5 h-2.5 mt-1 bg-[#007E40] rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center border-[#666666] border px-4 sm:px-5 py-2.5 sm:py-3 text-black hover:bg-gray-100 bg-[#F5F5F5] font-medium text-sm sm:text-base"
              >
                READ MORE ABOUT US
                <ArrowUpRight className="w-5 h-5 ml-4 text-[#cc3f27]" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}