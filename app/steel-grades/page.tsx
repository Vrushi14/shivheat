// import { Footer } from "@/components/layout/footer"
// import { Header } from "@/components/layout/header"
// import type { Metadata } from "next"

// export const metadata: Metadata = {
//   title: "Steel Grades We Treat | Shiv Heat-Tech",
//   description:
//     "Comprehensive list of tool steels, high-speed steels, and stainless steel grades processed through vacuum heat treatment at Shiv Heat-Tech.",
// }

// const steelGradesData = [
//   {
//     category:
//       "cold work tool steels applications: press tools, dies, forming tools, jigs, fixtures etc.",
//     grades:
//       "d2, k110, k340, a2, skd 11, swerker 21, sleipner, vanadis-4, vanadis-6, vanadis-10, calmax etc.",
//   },
//   {
//     category:
//       "hot work tool steel applications: pdc dies, hot/warm forging dies, press tools etc.",
//     grades:
//       "h11, h13, h21, 1.2344, hds hp1, dac, w302, w320, w360, orvar supreme, dievar, skd61 etc.",
//   },
//   {
//     category: "plastic mould steel applications: plastic moulds",
//     grades: "p20, 1.2378 etc.",
//   },
//   {
//     category:
//       "high speed steels applications: cutting tools, shearing tools, blades, dies etc.",
//     grades:
//       "m2, m4, m35, m42, t1, t2, t15, asp 23, asp 30, asp 60, s290, s390, s600, 1.3343, 1.3243, 1.3247 etc.",
//   },
//   {
//     category:
//       "martensitic stainless steels applications: surgical tools, valve seats plug-stem, food processing industry, oil & gas industries.",
//     grades:
//       "stavax, impax supreme, nimax, unimax, 1.2083, ss 410, ss 420, ss 440b, ss 440c, m310, m390 etc.",
//   },
// ]

// export default function SteelGradesPage() {
//   return (
//     <div className="min-h-screen">
//       <Header />

//       {/* Hero Section - unchanged */}
//         <section className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{ backgroundImage: "url('/images/shivhero.png')" }}
//         />
//         <div className="absolute inset-0 bg-slate-900/60" />
//         <div className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8">
//           <h1 className="font-medium text-left text-3xl md:text-5xl lg:text-[4rem] text-white leading-tight lg:leading-[5rem]">
//             STEEL <br></br> GRADES
//           </h1>
//         </div>
//       </section>

//       {/* Main Content */}
//       <section className="py-16 px-4">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-xl md:text-[2.8125rem] font-bold text-[#000000] mb-14 text-center">
//             Processing Material ( Tools Steels ) Grades in Vacuum
//           </h2>

//           {/* Steel Grades Table */}
//           <div className="bg-white md:mx-10 overflow-x-auto">
//             <table className="w-full table-fixed border-separate border-spacing-0">
//               {/* Enforce equal 50/50 columns */}
//               <colgroup>
//                 <col className="w-1/2" />
//                 <col className="w-1/2" />
//               </colgroup>

//               <thead>
//                 <tr>
//                   <th className="bg-[#cc3f27] text-white py-6 px-8 text-[2rem] font-bold text-center">
//                     Category
//                   </th>
//                   <th className="bg-[#000000] text-white py-6 px-8 text-[2rem] font-bold text-center">
//                     Grade
//                   </th>
//                 </tr>
//               </thead>

//                 <tbody>
//                 {steelGradesData.map((item, index) => (
//                     <tr key={index} className="odd:bg-white even:bg-[#F8F8F8]">
//                     <td className="align-top px-8 py-10 text-[2rem] text-gray-800 font-normal leading-tight ">
//                         {item.category}
//                     </td>
//                     <td className="align-top px-8 py-10 text-[2rem] text-gray-800 font-normal leading-tight  ">
//                         {item.grades}
//                     </td>
//                     </tr>
//                 ))}
//                 </tbody>

//             </table>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   )
// }
"use client"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { motion } from "framer-motion"

const steelGradesData = [
  {
    category:
      "Cold Work Tool Steels (a wear resistance steel) Applications: Blanking, Forming, Thread Rolling, Cutting, Stamping, Wood Working, Moulding, Pressing, Cutting, Jigs, Fixtures etc.",
    grades:
      "D2, K110, K340, A2, A8, S7, Sleipner, Vanadis-4, Vanadis-6, Vanadis-10, CPM 10 V, A11, K294, Calmax, 1.2379, SKD11, X152CrMoV12, A681, AS 4100, EN ISO 4957 Etc.",
  },
  {
    category:
      "Hot Work Tool Steels (resist softening at higher temperature steel) Applications: Casting, Hot Forming, Forging, Extrusions, Pressing etc.",
    grades:
      "HDS, H13, H11, 1.2344, SKD 61, H21, HP 1, DAC, W302, W320, W360, Diever etc.",
  },
  {
    category:
      "High Speed Steels (a very high wear resistance steel) Applications: Cutting, Shearing, Dies, Tap, Drill, Broaching, Milling, Wood Work, Tooling etc.",
    grades:
      "M2 (1.3343), M4 (1.3351), M35 (1.3243), M42 (1.3247) T15 (1.3202), T42 (1.3207), S390, S600, ASP23, ASP 30, ASP 60 etc",
  },
  {
    category:
      "Stainless Steels (a corrosion resistant and martensitic steel) Applications: Surgical Instruments, Measuring gauge, knives, Shearing, Dies, Moulds, Turbines, Dairies, Aircrafts, Fasteners, Valves, Nuclear Reactor Component, Jet Engine, Textile, Paper Ind. Etc.",
    grades:
      "SS 410 (X6Cr13), SS 420 (1.4034, X46Cr13), SS 440 A (1.41090, X70CrMo15), 440 B (1.2316, X91CrMoV18), SS 440 C (1.4125, X10CrMo17), SS 431 (104057), 17-4 PH etc.",
  },
  {
    category:
      "Mould Steels (a majority of plastic products steel) Applications: Injection moulding, Blow Mouldings etc.",
    grades: "1.2316, 1.2083, Stavex, M310, M390 etc.",
  },
]

export default function SteelGradesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <motion.section 
        className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/shivhero.svg')" }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <motion.div 
          className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="font-medium text-left text-3xl md:text-5xl lg:text-[4rem] text-white leading-tight lg:leading-[5rem]">
            STEEL <br /> GRADES
          </h1>
        </motion.div>
      </motion.section>

      {/* Main Content */}
      <motion.section 
        className="py-16 px-4 flex-1"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-xl md:text-[2.8125rem] font-bold text-[#000000] mb-14 text-center"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Processing Material ( Tools Steels ) Grades in Vacuum
          </motion.h2>

          {/* Steel Grades Table */}
          <motion.div 
            className="bg-white md:mx-10 overflow-x-auto rounded-lg shadow-md"
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            whileInView={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
          >
            <table className="w-full border-collapse">
              <thead>
                <motion.tr
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <th className="bg-[#cc3f27] text-white py-10 px-10 text-xl md:text-2xl font-bold text-center w-1/2 border border-gray-200">
                    Category
                  </th>
                  <th className="bg-[#000000] text-white py-10 px-10 text-xl md:text-2xl font-bold text-center w-1/2 border border-gray-200">
                    Grade
                  </th>
                </motion.tr>
              </thead>
              <tbody>
                {steelGradesData.map((item, index) => (
                  <motion.tr
                    key={index}
                    className="odd:bg-white even:bg-[#F8F8F8] border border-[#666666]"
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ backgroundColor: "#f3f4f6", scale: 1.01 }}
                  >
                    <motion.td 
                      className="align-top px-8 py-8 text-lg md:text-xl text-[#000000] leading-relaxed border border-gray-200"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {item.category}
                    </motion.td>
                    <motion.td 
                      className="align-top px-8 py-8 text-lg md:text-xl text-[#000000] leading-relaxed border border-gray-200"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {item.grades}
                    </motion.td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </div>
  )
}