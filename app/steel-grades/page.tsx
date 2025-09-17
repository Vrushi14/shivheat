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
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Steel Grades We Treat | Shiv Heat-Tech",
  description:
    "Comprehensive list of tool steels, high-speed steels, and stainless steel grades processed through vacuum heat treatment at Shiv Heat-Tech.",
}

const steelGradesData = [
  {
    category:
      "cold work tool steels applications: press tools, dies, forming tools, jigs, fixtures etc.",
    grades:
      "d2, k110, k340, a2, skd 11, swerker 21, sleipner, vanadis-4, vanadis-6, vanadis-10, calmax etc.",
  },
  {
    category:
      "hot work tool steel applications: pdc dies, hot/warm forging dies, press tools etc.",
    grades:
      "h11, h13, h21, 1.2344, hds hp1, dac, w302, w320, w360, orvar supreme, dievar, skd61 etc.",
  },
  {
    category: "plastic mould steel applications: plastic moulds",
    grades: "p20, 1.2378 etc.",
  },
  {
    category:
      "high speed steels applications: cutting tools, shearing tools, blades, dies etc.",
    grades:
      "m2, m4, m35, m42, t1, t2, t15, asp 23, asp 30, asp 60, s290, s390, s600, 1.3343, 1.3243, 1.3247 etc.",
  },
  {
    category:
      "martensitic stainless steels applications: surgical tools, valve seats plug-stem, food processing industry, oil & gas industries.",
    grades:
      "stavax, impax supreme, nimax, unimax, 1.2083, ss 410, ss 420, ss 440b, ss 440c, m310, m390 etc.",
  },
]

export default function SteelGradesPage() {
  return (
    <div className="min-h-screen flex flex-col">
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
            STEEL <br /> GRADES
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 flex-1">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl md:text-[2.8125rem] font-bold text-[#000000] mb-14 text-center">
            Processing Material ( Tools Steels ) Grades in Vacuum
          </h2>

          {/* Steel Grades Table */}
          <div className="bg-white md:mx-10 overflow-x-auto rounded-lg shadow-md">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="bg-[#cc3f27] text-white py-10 px-10 text-xl md:text-2xl font-bold text-center w-1/2 border border-gray-200">
                    Category
                  </th>
                  <th className="bg-[#000000] text-white py-10 px-10 text-xl md:text-2xl font-bold text-center w-1/2 border border-gray-200">
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody>
                {steelGradesData.map((item, index) => (
                  <tr
                    key={index}
                    className="odd:bg-white even:bg-[#F8F8F8] border border-[#666666]"
                  >
                    <td className="align-top px-8 py-8 text-lg md:text-xl text-[#000000] leading-relaxed border border-gray-200">
                      {item.category}
                    </td>
                    <td className="align-top px-8 py-8 text-lg md:text-xl text-[#000000]  leading-relaxed border border-gray-200">
                      {item.grades}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
