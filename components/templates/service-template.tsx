// "use client"

// import { Button } from "@/components/ui/button"
// import { Card } from "@/components/ui/card"
// import { Check, Download, Plus, X } from "lucide-react"
// import Link from "next/link"
// import { useState } from "react"

// interface ServiceData {
//   title: string
//   subtitle: string
//   description: string
//   additionalInfo: string
//   processTitle: string
//   processSubtitle: string
//   processDescription: string
//   processDetails: string
//   benefits: string[]
//   conclusion: string
//   industries: string[]
//   faqs: Array<{
//     question: string
//     answer: string
//   }>
// }

// interface ServiceTemplateProps {
//   data: ServiceData
// }

// export default function ServiceTemplate({ data }: ServiceTemplateProps) {
//     const [openFaq, setOpenFaq] = useState<number | null>(0)

//   const services = [
//     { name: "Vacuum Hardening", active: data.title.includes("VACUUM HARDENING"), href: "/services/vacuum-hardening" },
//     { name: "Vacuum Tempering", active: data.title.includes("VACUUM TEMPERING"), href: "/services/vacuum-tempering" },
//     { name: "Stress Relieving", active: data.title.includes("STRESS RELIEVING"), href: "/services/stress-relieving" },
//     { name: "Annealing", active: data.title.includes("ANNEALING"), href: "/services/annealing" },
//   ]

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="relative h-96 bg-gradient-to-r from-slate-900 to-slate-700 flex items-center justify-center overflow-hidden">
//         <div
//           className="absolute inset-0 bg-cover bg-center opacity-30"
//           style={{
//             backgroundImage: "url('/images/shivhero.png')",
//           }}
//         />
//         <div className="relative z-10 w-full">
//           <h1 className=" mx-28 font-medium  md:max-w-xl text-left text-[4rem] text-white leading-20  ">{data.title}</h1>
//         </div>
//       </section>

//       {/* Main Content */}
//       <section className="py-16 px-4">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Sidebar */}
//             <div className="lg:col-span-1 space-y-10">
//               {/* Services Menu */}
//               <Card className="p-4 rounded-none border-[#B5B5B5]  
//                shadow-none overflow-hidden">
//                 <div className="bg-[#CC3F27] text-white p-6">
//                   <h3 className="text-[2rem] font-medium">Services</h3>
//                 </div>
//                 <div className="p-0">
//                   {services.map((service, index) => (
//                     <Link
//                       key={index}
//                       href={service.href}
//                       className={`block p-4 border-b border-[#B5B5B5] last:border-b-0 font-medium leading-12 cursor-pointer hover:bg-gray-50 text-2xl ${
//                         service.active
//                           ? "bg-red-50  border-l-4 border-l-red-600 text-red-600 "
//                           : "text-[#444444]"
//                       }`}
//                     >
//                       {service.name}
//                     </Link>
//                   ))}
//                 </div>
//               </Card>

//               {/* Download Brochure */}
//               <Card className="p-4 shadow-none border-[#b5b5b5] rounded-none overflow-hidden">
//                 <div className="bg-[#cc3f27] text-white p-6">
//                   <h3 className="text-[2rem] font-medium">Download Brochure</h3>
//                 </div>
//                 <div className="p-4">
//                   <p className="text-[#444444] border-b pb-6 border-[#cdcdcd] font-normal tracking-tighter text-2xl mb-4">
//                     Please download our document to see specific data of the service and how we work.
//                   </p>
//                   <Button
//                     variant="outline"
//                     className="w-full border-0 shadow-none justify-start text-[#444444] bg-transparent font-normal text-2xl"
//                   >
                   
//                     Download Brochure
//                      <Download className="w-6 h-6 mr-2 text-[#CC3F27]" />
//                   </Button>
                  
//                 </div>
//               </Card>
//             </div>

//             {/* Main Content */}
//             <div className="lg:col-span-2 space-y-8">
//               {/* Service Image Placeholder */}
//               <div className="w-full h-88 bg-[#D9D9D9]  flex items-center justify-center">
//                 <div
//                   className="w-full h-full bg-cover bg-center rounded-lg"
//                   style={{
//                     backgroundImage: "url('/vacuum-hardening-furnace-industrial-equipment.jpg')",
//                   }}
//                 />
//               </div>

//               {/* Service Title and Description */}
//               <div className="">
//                 <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-2">
//                   {data.title
//                     .replace(/VACUUM |STRESS /, "")
//                     .replace(
//                       /HARDENING|TEMPERING|RELIEVING|ANNEALING/,
//                       (match) => match.charAt(0) + match.slice(1).toLowerCase(),
//                     )}
//                 </h2>
//                 <h3 className="text-[2rem] font-normal text-[#000000] mb-6">{data.subtitle}</h3>

//                 <p className="text-[#444444] font-normal text-[1rem] leading-relaxed mb-4">{data.description}</p>

//                 <p className="text-gray-700 leading-relaxed">{data.additionalInfo}</p>
//               </div>

//               {/* Process Explanation */}
//               <div>
//                 <h2 className="text-[2.8125rem] font-bold text-[#000000] ">{data.processTitle}</h2>
//                 <h3 className="text-[2rem] font-normal text-[#000000] mb-4">{data.processSubtitle}</h3>

//                 <p className="text-[#444444] leading-relaxed mb-4 text-[1rem] ">{data.processDescription}</p>

//                 <p className="text-[#444444] leading-relaxed  text-[1rem] mb-6">{data.processDetails}</p>

//                 {/* Benefits List */}
//                 <ul className="space-y-3 mb-6">
//                   {data.benefits.map((benefit, index) => (
//                     <li key={index} className="flex items-center gap-3">
//                       <div className="w-2.5 h-2.5 rounded-full bg-[#007E40] " ></div>
//                       <span className="text-[000000] leading-8 text-[1rem]">{benefit}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <p className="text-[#444444]  text-[1rem]  leading-relaxed">{data.conclusion}</p>
//               </div>

//               {/* Who We Serve */}
//               <div>
//                 <h2 className="text-[2.8125rem] font-bold text-[#000000] ">Who We Serve</h2>
//                 <p className="text-[#444444] leading-relaxed  text-[1rem]  mb-6">
//                   We work with a wide range of industries, including:
//                 </p>

//                 <ul className="space-y-3">
//                   {data.industries.map((industry, index) => (
//                     <li key={index} className="flex items-center gap-3">
//                       <div className=" w-2.5 h-2.5 rounded-full bg-[#007E40] "></div>
//                       <span className="text-gray-700">{industry}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div>
//                 <h2 className="text-[2.8125rem] font-bold text-[#000000]  mb-6">
//                   {data.title
//                     .replace(/VACUUM |STRESS /, "")
//                     .replace(
//                       /HARDENING|TEMPERING|RELIEVING|ANNEALING/,
//                       (match) => match.charAt(0) + match.slice(1).toLowerCase(),
//                     )}{" "}
//                   - Frequently Asked Questions (FAQs)
//                 </h2>

//                 <div className="space-y-4">
//                   {data.faqs.map((faq, index) => (
//                     <div key={index} className="border   overflow-hidden">
//                       <button
//                         onClick={() => setOpenFaq(openFaq === index ? null : index)}
//                         className="w-full p-4 text-left bg-[#F6F6F6] hover:bg-gray-100 transition-colors flex items-center justify-between border-t  cursor-pointer "
//                       >
//                         <span className="font-normal text-[1rem] text-[#000000]">{faq.question}</span>
//                         {openFaq === index ? (
//                           <X className="w-5 h-5 text-gray-600 flex-shrink-0" />
//                         ) : (
//                           <Plus className="w-5 h-5 text-gray-600 flex-shrink-0" />
//                         )}
//                       </button>
//                       {openFaq === index && (
//                         <div className="p-4 bg-[#F6F6F6] border-t border-[#B5B5B5]">
//                           <p className="font-normal text-[1rem] text-[#000000]">{faq.answer}</p>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//                 </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   )
// }

"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, Plus, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ServiceData {
  title: string
  subtitle: string
  description: string
  additionalInfo: string
  processTitle: string
  processSubtitle: string
  processDescription: string
  processDetails: string
  benefits: string[]
  conclusion: string
  industries: string[]
  faqs: Array<{
    question: string
    answer: string
  }>
}

interface ServiceTemplateProps {
  data: ServiceData
}

export default function ServiceTemplate({ data }: ServiceTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const services = [
    { name: "Vacuum Hardening", active: data.title.includes("VACUUM HARDENING"), href: "/services/vacuum-hardening" },
    { name: "Vacuum Tempering", active: data.title.includes("VACUUM TEMPERING"), href: "/services/vacuum-tempering" },
    { name: "Stress Relieving", active: data.title.includes("STRESS RELIEVING"), href: "/services/stress-relieving" },
    { name: "Annealing", active: data.title.includes("ANNEALING"), href: "/services/annealing" },
  ]

  return (
    <>
      {/* Hero Section */}
      <motion.section 
        className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/shivhero.png')" }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <motion.div 
          className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="font-medium lg:max-w-xl text-left text-3xl md:text-5xl lg:text-[4rem] text-white leading-tight lg:leading-[5rem]">
            {data.title}
          </h1>
        </motion.div>
      </motion.section>

      {/* Main Content */}
      <motion.section 
        className="py-12 sm:py-16 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <motion.div 
              className="lg:col-span-1 space-y-8 sm:space-y-10"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Services Menu */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-0 rounded-none border-[#B5B5B5] shadow-none overflow-hidden">
                  <motion.div 
                    className="bg-[#CC3F27] text-white p-4 sm:p-6"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-xl sm:text-2xl md:text-[2rem] font-medium">Services</h3>
                  </motion.div>
                  <div>
                    {services.map((service, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ x: 5, backgroundColor: "#f9fafb" }}
                      >
                        <Link
                          href={service.href}
                          className={`block px-4 py-3 sm:p-4 border-b border-[#B5B5B5] last:border-b-0 font-medium leading-8 sm:leading-12 cursor-pointer text-lg sm:text-xl md:text-2xl transition-colors duration-200 ${
                            service.active
                              ? "bg-red-50 border-l-4 border-l-red-600 text-red-600"
                              : "text-[#444444]"
                          }`}
                        >
                          {service.name}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Download Brochure */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-0 shadow-none border-[#b5b5b5] rounded-none overflow-hidden">
                  <motion.div 
                    className="bg-[#cc3f27] text-white p-4 sm:p-6"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-xl sm:text-2xl md:text-[2rem] font-medium">Download Brochure</h3>
                  </motion.div>
                  <motion.div 
                    className="p-4 sm:p-6"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    viewport={{ once: true }}
                  >
                    <p className="text-[#444444] border-b pb-4 sm:pb-6 border-[#cdcdcd] font-normal tracking-tight text-base sm:text-lg md:text-2xl mb-4">
                      Please download our document to see specific data of the service and how we work.
                    </p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Button
                        variant="outline"
                        className="w-full border-0 shadow-none justify-between sm:justify-start text-[#444444] bg-transparent font-normal text-base sm:text-xl md:text-2xl"
                      >
                        Download Brochure
                        <motion.div
                          animate={{ y: [0, -2, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <Download className="w-5 h-5 sm:w-6 sm:h-6 text-[#CC3F27]" />
                        </motion.div>
                      </Button>
                    </motion.div>
                  </motion.div>
                </Card>
              </motion.div>
            </motion.div>

            {/* Main Content */}
            <motion.div 
              className="lg:col-span-2 space-y-8"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {/* Service Image */}
              <motion.div 
                className="w-full h-56 sm:h-72 md:h-88 bg-[#D9D9D9] flex items-center justify-center overflow-hidden rounded-lg"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                  style={{
                    backgroundImage: "url('/vacuum-hardening-furnace-industrial-equipment.jpg')",
                  }}
                />
              </motion.div>

              {/* Service Title and Description */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <motion.h2 
                  className="text-2xl sm:text-4xl md:text-[2.8125rem] font-bold text-[#000000] mb-2"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  {data.title
                    .replace(/VACUUM |STRESS /, "")
                    .replace(
                      /HARDENING|TEMPERING|RELIEVING|ANNEALING/,
                      (match) => match.charAt(0) + match.slice(1).toLowerCase(),
                    )}
                </motion.h2>
                <motion.h3 
                  className="text-lg sm:text-2xl md:text-[2rem] font-normal text-[#000000] mb-4 sm:mb-6"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  {data.subtitle}
                </motion.h3>

                <motion.p 
                  className="text-[#444444] font-normal text-sm sm:text-base leading-relaxed mb-4"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  {data.description}
                </motion.p>

                <motion.p 
                  className="text-gray-700 text-sm sm:text-base leading-relaxed"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  {data.additionalInfo}
                </motion.p>
              </motion.div>

              {/* Process Explanation */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.h2 
                  className="text-2xl sm:text-4xl md:text-[2.8125rem] font-bold text-[#000000]"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  {data.processTitle}
                </motion.h2>
                <motion.h3 
                  className="text-lg sm:text-2xl md:text-[2rem] font-normal text-[#000000] mb-3 sm:mb-4"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  {data.processSubtitle}
                </motion.h3>

                <motion.p 
                  className="text-[#444444] leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  {data.processDescription}
                </motion.p>

                <motion.p 
                  className="text-[#444444] leading-relaxed mb-5 sm:mb-6 text-sm sm:text-base"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  viewport={{ once: true }}
                >
                  {data.processDetails}
                </motion.p>

                {/* Benefits List */}
                <motion.ul 
                  className="space-y-2 sm:space-y-3 mb-5 sm:mb-6"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  viewport={{ once: true }}
                >
                  {data.benefits.map((benefit, index) => (
                    <motion.li 
                      key={index} 
                      className="flex items-center gap-2 sm:gap-3"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#007E40]"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 1.3 + index * 0.1 }}
                        viewport={{ once: true }}
                      />
                      <span className="text-[#000000] leading-6 sm:leading-8 text-sm sm:text-base">{benefit}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.p 
                  className="text-[#444444] text-sm sm:text-base leading-relaxed"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                  viewport={{ once: true }}
                >
                  {data.conclusion}
                </motion.p>
              </motion.div>

              {/* Who We Serve */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
              >
                <motion.h2 
                  className="text-2xl sm:text-4xl md:text-[2.8125rem] font-bold text-[#000000]"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  Who We Serve
                </motion.h2>
                <motion.p 
                  className="text-[#444444] leading-relaxed text-sm sm:text-base mb-4 sm:mb-6"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  We work with a wide range of industries, including:
                </motion.p>

                <motion.ul 
                  className="space-y-2 sm:space-y-3"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  viewport={{ once: true }}
                >
                  {data.industries.map((industry, index) => (
                    <motion.li 
                      key={index} 
                      className="flex items-center gap-2 sm:gap-3"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#007E40]"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 1.2 + index * 0.1 }}
                        viewport={{ once: true }}
                      />
                      <span className="text-gray-700 text-sm sm:text-base">{industry}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              {/* FAQs */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.h2 
                  className="text-2xl sm:text-4xl md:text-[2.8125rem] font-bold text-[#000000] mb-4 sm:mb-6"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  {data.title
                    .replace(/VACUUM |STRESS /, "")
                    .replace(
                      /HARDENING|TEMPERING|RELIEVING|ANNEALING/,
                      (match) => match.charAt(0) + match.slice(1).toLowerCase(),
                    )}{" "}
                  - Frequently Asked Questions (FAQs)
                </motion.h2>

                <div className="space-y-3 sm:space-y-4">
                  {data.faqs.map((faq, index) => (
                    <motion.div 
                      key={index} 
                      className="border overflow-hidden"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.01 }}
                    >
                      <motion.button
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        className="w-full p-3 sm:p-4 text-left bg-[#F6F6F6] hover:bg-gray-100 transition-colors flex items-center justify-between border-t cursor-pointer"
                        whileHover={{ backgroundColor: "#f3f4f6" }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="font-normal text-sm sm:text-base text-[#000000]">{faq.question}</span>
                        <motion.div
                          animate={{ rotate: openFaq === index ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {openFaq === index ? (
                            <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
                          ) : (
                            <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
                          )}
                        </motion.div>
                      </motion.button>
                      <AnimatePresence>
                        {openFaq === index && (
                          <motion.div 
                            className="bg-[#F6F6F6] border-t border-[#B5B5B5] overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <motion.p 
                              className="p-3 sm:p-4 font-normal text-sm sm:text-base text-[#000000]"
                              initial={{ y: -10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ duration: 0.2, delay: 0.1 }}
                            >
                              {faq.answer}
                            </motion.p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  )
}
