// "use client"
// import { useState } from "react"
// import { ChevronRight } from "lucide-react"
// import Image from "next/image"
// import { ProductsSection } from "./products-section"

// const servicesData = {
//   "Vacuum Hardening": {
//     title: "Vacuum Hardening",
//     subtitle: "High-Precision, Clean Heat Treatment",
//     description: "Enhance wear resistance and dimensional accuracy with our advanced vacuum hardening process. Ideal for high-precision parts, this treatment delivers uniform hardness without oxidation – perfect for aerospace, die, and tool components.",
//     benefits: [
//       "No surface scaling or decarburization",
//       "Minimal distortion, even in complex shapes", 
//       "Ideal for low alloy tool steels"
//     ],
//     image: "/section-products.png"
//   },
//   "Vacuum Tempering": {
//     title: "Vacuum Tempering",
//     subtitle: "Precise Temperature Control for Optimal Properties",
//     description: "Achieve the perfect balance of hardness and toughness with our vacuum tempering services. This controlled heating process reduces brittleness while maintaining strength, ensuring your components meet exact specifications.",
//     benefits: [
//       "Precise temperature uniformity",
//       "Reduced risk of cracking and distortion",
//       "Enhanced mechanical properties"
//     ],
//     image: "/section-products.png"
//   },
//   "Stress Relieving": {
//     title: "Stress Relieving",
//     subtitle: "Eliminate Internal Stress for Better Performance",
//     description: "Remove residual stresses from machining, welding, or forming operations with our stress relieving treatments. This process improves dimensional stability and prevents warping during service.",
//     benefits: [
//       "Improved dimensional stability",
//       "Prevents warping and cracking",
//       "Extended component lifespan"
//     ],
//     image: "/section-products.png"
//   },
//   "Annealing": {
//     title: "Annealing",
//     subtitle: "Softening and Improving Workability",
//     description: "Enhance machinability and formability with our annealing processes. This heat treatment softens metals, relieves stress, and refines grain structure for improved workability and reduced machining forces.",
//     benefits: [
//       "Improved machinability and formability",
//       "Refined grain structure",
//       "Reduced hardness for easier processing"
//     ],
//     image: "/section-products.png"
//   }
// }

// export function ServicesSection() {
//   const [activeService, setActiveService] = useState("Vacuum Hardening")
//   const currentService = servicesData[activeService as keyof typeof servicesData]

//   return (
//     <>
//     <section className="pt-20 pb-80 bg-[#F3F3F3]">
//       <div className=" container mx-auto">
//  <div className="flex justify-between max-w-5xl items-center">
//           <div className="" >
//             <div className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.15rem] text-black font-bold mb-2">OUR SERVICES</div>
//             <h2 className="text-4xl font-bold mb-6 leading-10 tracking-wide text-gray-900">
//               Comprehensive Heat
//               <br />
//               Treatment Solutions
//             </h2>
//           </div>
          
//           <div className="flex gap-8 items-center " >
//             <div className=" bg-[#CC3F27] w-[0.05rem] h-[3rem] "></div>
//             <p className="text-[#444444] max-w-lg text-lg leading-6 ">
//               We offer a full range of metallurgical services designed to enhance durability, strength, and
//               metallurgical integrity.
//             </p>
//           </div>
//         </div>
//       </div>
//       <div className=" ">
//         {/* <div className="flex justify-between max-w-5xl items-center">
//           <div className="" >
//             <div className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.15rem] text-black font-bold mb-2">OUR SERVICES</div>
//             <h2 className="text-4xl font-bold mb-6 leading-10 tracking-wide text-gray-900">
//               Comprehensive Heat
//               <br />
//               Treatment Solutions
//             </h2>
//           </div>
          
//           <div className="flex gap-8 items-center " >
//             <div className=" bg-[#CC3F27] w-[0.05rem] h-[3rem] "></div>
//             <p className="text-[#444444] max-w-lg text-lg leading-6 ">
//               We offer a full range of metallurgical services designed to enhance durability, strength, and
//               metallurgical integrity.
//             </p>
//           </div>
//         </div> */}

//         {/* Service Tabs */}
//         <div className="mt-8 ">
//           <div className="flex flex-wrap   gap-16 border-y border-[#666666] ">
//             <div className=" container mx-auto">
//                   {Object.keys(servicesData).map((service) => (
//               <button 
//                 key={service}
//                 onClick={() => setActiveService(service)}
//                 className={`px-10  py-6 cursor-pointer text-xl font-medium ${
//                   activeService === service 
//                     ? "bg-[#CC3F27] text-white" 
//                     : "text-black hover:bg-gray-100"
//                 } ${service === "Annealing" ? "px-8" : ""}`}
//               >
//                 {service}
//               </button>
//             ))}
//             </div>
          
//           </div>

//           {/* Service Content */}
//           <div className="grid md:grid-cols-2 container mx-auto  items-center gap-12 py-12">
//             <div>
//               <h3 className="text-4xl font-bold mb-4 text-gray-900">{currentService.title}</h3>
//               <h4 className=" text-black mb-6 text-3xl ">{currentService.subtitle}</h4>
//               <p className="text-[#444444] leading-8 mb-8 text-[1rem]">
//                 {currentService.description}
//               </p>

//               <ul className="space-y-3 mb-8 leading-10">
//                 {currentService.benefits.map((benefit: string, index: number) => (
//                   <li key={index} className="flex items-center text-gray-600">
//                     <div className="w-2.5 h-2.5 bg-[#007E40] rounded-full mr-3"></div>
//                     {benefit}
//                   </li>
//                 ))}
//               </ul>

//               <button className="border-[#666666] font-medium text-sm flex items-center gap-10  px-8 py-3 border-[0.0825rem] hover:bg-gray-100 bg-transparent text-black ">
//                 READ MORE
//                 <ChevronRight className="w-4 h-4 " />
//               </button>
//             </div>
//             <div>
//               <Image
//                 src={currentService.image}
//                 alt="Metal components"
//                 width={688}
//                 height={570}
//                 className="rounded-none"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
      
//     </section>
//     <div className=" -mt-80">
//       <ProductsSection/>
//     </div>
    
//     </>
//   )
// }

"use client"
import { useState } from "react"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import Image from "next/image"
import { ProductsSection } from "./products-section"
import { motion, AnimatePresence } from "framer-motion"

const servicesData = {
  "Vacuum Hardening": {
    title: "Vacuum Hardening",
    subtitle: "High-Precision, Clean Heat Treatment",
    description:
      "Enhance wear resistance and dimensional accuracy with our advanced vacuum hardening process. Ideal for high-precision parts, this treatment delivers uniform hardness without oxidation – perfect for aerospace, die, and tool components.",
    benefits: [
      "No surface scaling or decarburization",
      "Minimal distortion, even in complex shapes",
      "Ideal for low alloy tool steels",
    ],
    image: "/section-products.png",
  },
  "Vacuum Tempering": {
    title: "Vacuum Tempering",
    subtitle: "Precise Temperature Control for Optimal Properties",
    description:
      "Achieve the perfect balance of hardness and toughness with our vacuum tempering services. This controlled heating process reduces brittleness while maintaining strength, ensuring your components meet exact specifications.",
    benefits: [
      "Precise temperature uniformity",
      "Reduced risk of cracking and distortion",
      "Enhanced mechanical properties",
    ],
    image: "/section-products.png",
  },
  "Stress Relieving": {
    title: "Stress Relieving",
    subtitle: "Eliminate Internal Stress for Better Performance",
    description:
      "Remove residual stresses from machining, welding, or forming operations with our advanced stress relieving treatments. This reliable process improves dimensional stability, increases service life, and prevents unwanted warping during service.",
    benefits: [
      "Improved dimensional stability",
      "Prevents warping and cracking",
      "Extended component lifespan",
    ],
    image: "/section-products.png",
  },
  Annealing: {
    title: "Annealing",
    subtitle: "Softening and Improving Workability",
    description:
      "Enhance machinability and formability with our specialized annealing processes. This heat treatment softens metals, relieves internal stress, and refines grain structure for improved workability, reduced machining forces, and better overall performance.",
    benefits: [
      "Improved machinability and formability",
      "Refined grain structure",
      "Reduced hardness for easier processing",
    ],
    image: "/section-products.png",
  },
}

export function ServicesSection() {
  const [activeService, setActiveService] = useState("Vacuum Hardening")
  const currentService = servicesData[activeService as keyof typeof servicesData]

  return (
    <>
      <motion.section 
        className="pt-20 pb-80 bg-[#F3F3F3]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-4">
          {/* Heading */}
          <motion.div 
            className="flex flex-col lg:flex-row justify-between max-w-5xl items-start lg:items-center gap-6"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.15rem] text-black font-bold mb-2"
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                viewport={{ once: true }}
              >
                OUR SERVICES
              </motion.div>
              <motion.h2 
                className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 leading-snug sm:leading-10 tracking-wide text-gray-900"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                Comprehensive Heat
                <br />
                Treatment Solutions
              </motion.h2>
            </motion.div>

            <motion.div 
              className="flex gap-4 lg:gap-8 items-start lg:items-center"
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="hidden lg:block bg-[#CC3F27] w-[0.05rem] h-[3rem]"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                viewport={{ once: true }}
              />
              <motion.p 
                className="text-[#444444] max-w-lg text-base sm:text-lg leading-6"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
              >
                We offer a full range of metallurgical services designed to
                enhance durability, strength, and metallurgical integrity.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>

        {/* Service Tabs */}
        <motion.div 
          className="mt-8 border-y border-[#666666] overflow-x-auto"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          viewport={{ once: true }}
        >
          <div className="flex min-w-max container mx-auto px-4 gap-4 sm:gap-8">
            {Object.keys(servicesData).map((service, index) => (
              <motion.button
                key={service}
                onClick={() => setActiveService(service)}
                className={`px-6 sm:px-10 cursor-pointer py-4 sm:py-6 text-base sm:text-xl font-medium whitespace-nowrap transition-colors duration-300 ${
                  activeService === service
                    ? "bg-[#CC3F27] text-white"
                    : "text-black hover:bg-gray-100"
                }`}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {service}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Service Content */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeService}
            className="grid md:grid-cols-2 container mx-auto items-center gap-8 sm:gap-12 py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="md:max-w-none md:px-0 md:mx-0 px-4"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.h3 
                className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 text-gray-900"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {currentService.title}
              </motion.h3>
              <motion.h4 
                className="text-lg sm:text-3xl text-black mb-4 sm:mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {currentService.subtitle}
              </motion.h4>
              <motion.p 
                className="text-[#444444] leading-7 sm:leading-8 mb-6 sm:mb-8 text-sm sm:text-base"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {currentService.description}
              </motion.p>

              <motion.ul 
                className="space-y-3 mb-6 sm:mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                {currentService.benefits.map((benefit: string, index: number) => (
                  <motion.li 
                    key={index} 
                    className="flex items-center text-gray-600"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <motion.div 
                      className="w-2.5 h-2.5 bg-[#007E40] rounded-full mr-3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                    ></motion.div>
                    {benefit}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
              >
                <motion.button 
                  className="border-[#666666] font-medium text-sm sm:text-base flex items-center gap-6 sm:gap-10 px-6 sm:px-8 py-2.5 sm:py-3 border hover:bg-gray-100 bg-transparent cursor-pointer text-black"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  READ MORE
                  <motion.div
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowUpRight className="w-5 h-5 ml-4 text-[#cc3f27]" />
                  </motion.div>
                </motion.button>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <Image
                src={currentService.image}
                alt="Metal components"
                width={688}
                height={570}
                className="rounded-none w-full h-auto"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.section>

      {/* Products Section */}
      <div className="-mt-60 sm:-mt-80">
        <ProductsSection />
      </div>
    </>
  )
}
