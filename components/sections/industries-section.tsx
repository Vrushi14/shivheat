// import { Card, CardContent } from "@/components/ui/card"
// import Image from "next/image"

// const industries = [
//   {
//     title: "HEAT TREATMENT FOR\nAUTOMOTIVE COMPONENTS",
//     image: "/automotive-parts-gears-bearings.png",
//     alt: "Automotive components",
//     description:
//       "We offer advanced heat treatment services for automotive parts such as gears, shafts, and fasteners to enhance durability, wear resistance, and fatigue life. Trusted by OEMs and tier-one suppliers across the Indian automotive industry.",
//     question: "What automotive parts can be heat treated?",
//     answer:
//       "We specialize in hardening components such as camshafts, differential gears, drive shafts to meet performance demands.",
//   },
//   {
//     title: "PRECISION THERMAL PROCESSING\nFOR AEROSPACE PARTS",
//     image: "/commercial-airplane-sunset-aerospace.png",
//     alt: "Aerospace industry",
//     description:
//       "Shiv Heat Tech provides high-precision vacuum and cryogenic treatment for aerospace components requiring exceptional strength, dimensional stability, tolerances, and structural integrity for critical parts. Ideal for turbines, landing gear, engine components, and aerospace fasteners.",
//     question: "What aerospace components benefit from heat treatment?",
//     answer:
//       "Landing gear, structural fasteners, high-speed bearings are commonly treated to ensure flight reliability.",
//   },
//   {
//     title: "INDUSTRIAL HEAT TREATMENT FOR\nHEAVY ENGINEERING",
//     image: "/industrial-heavy-machinery-gears.png",
//     alt: "Heavy engineering components",
//     description:
//       "We deliver robust thermal processing for large-scale components in the heavy engineering sector. Processes like vacuum hardening enhance wear resistance, structural stability and fatigue life. Perfect for industrial shafts, hydraulic parts, and machine bases.",
//     question: "Which heavy engineering parts need thermal treatment?",
//     answer:
//       "Large gears and machine parts, and load-bearing frames benefit from normalized and stress-relieved treatments.",
//   },
//   {
//     title: "HEAT TREATMENT SERVICES\nFOR RAILWAYS",
//     image: "/modern-high-speed-train.png",
//     alt: "Railway industry",
//     description:
//       "Our specialized treatments enhance the durability of railway components operating under extreme stress. Processes like induction hardening and tempering improve toughness and wear resistance, crucial for brake discs, couplings, brake pads, and rolling stock axles/wheels.",
//     question: "What railway parts are typically heat treated?",
//     answer:
//       "Axles, wheels, shafts, and coupling components require heat treatment to withstand high load cycles and abrasion.",
//   },
//   {
//     title: "CORROSION-RESISTANT HEAT\nTREATMENT FOR OIL & GAS",
//     image: "/offshore-oil-rig-sunset.png",
//     alt: "Oil and gas industry",
//     description:
//       "We provide thermal solutions for oilfield equipment exposed to harsh pressure, salt, and corrosive conditions. Vacuum and cryogenic treatments improve corrosion resistance and mechanical properties. Suitable for valves, drilling tools, couplings, and wellhead components.",
//     question: "How does heat treatment help in oil and gas?",
//     answer:
//       "Corrosion resistance and corrosion resistance, extending the service life of downhole and surface equipment.",
//   },
//   {
//     title: "TOOL & DIE HARDENING FOR MAXIMUM\nPERFORMANCE",
//     image: "/precision-cutting-tools-dies.png",
//     alt: "Precision tools and dies",
//     description:
//       "Our heat treatment processes improve the hardness, toughness, and wear resistance of precision tools and dies. Ideal for cutting tools, forging dies, stamping punches, and forming tools. Processes include vacuum hardening, tempering, and cryogenic stabilization.",
//     question: "Why is heat treatment important for tooling?",
//     answer:
//       "It helps maintain edge sharpness, prevents cracking under stress, and ensures dimensional stability in specific use.",
//   },
// ]

// export function IndustriesSection() {
//   return (
//     <section className="py-20 bg-white">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16">
//           <div className=" flex justify-center">
//           <div className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.2rem] text-black font-bold mb-2">INDUSTRIES WE SERVE</div>
//           </div>
          
//           <h2 className="text-5xl font-bold text-[#000000] mb-4">Shaping the Core of Critical Components</h2>
//           <p className="text-[#666666] max-w-4xl text-lg mx-auto">
//             Shiv Heat tech Bharat Pvt Ltd provides solutions to leading manufacturers across sectors such as:
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-6">
//           {industries.map((industry, index) => (
//             <Card key={index} className="border py-4 rounded-none border-gray-200 hover:shadow-lg transition-shadow">
              
//               <CardContent className="px-0">
//                 {/* <div className=" flex gap-1 items-center"> */}
//                   {/* <div className="w-1 bg-[#cc3f27]"></div> */}
//                  <h3 className="px-4 m-6 font-bold text-[#000000] mb-4 text-[1rem] whitespace-pre-line border-[3px] border-[#cc3f27] border-b-0 border-t-0 border-r-0  leading-5">{industry.title}</h3>
//                 {/* </div> */}
               
//                 <div className="my-6 px-6 ">
//                   <Image
//                     src={industry.image || "/placeholder.svg"}
//                     alt={industry.alt}
//                     width={407}
//                     height={213}
//                     className="w-full h-48 object-cover"
//                   />
//                 </div>
//                 <div className="border-1  relative border-[#666666]">
//                   <div className=" absolute right-0 -top-[3px] w-10 h-[3px] bg-[#cc3f27]"></div>
//                 </div>
//                 <p className="text-[#444444] px-6 py-4 font-helvetica tracking-wide  text-[1rem] mb-4">{industry.description}</p>
//                 <p className="font-bold text-lg px-6 py-4 text-[#000000]">{industry.question}</p>
//                 <p className="text-[#444444] px-6 pb-4  text-[1rem]">{industry.answer}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const industries = [
  {
    title: "HEAT TREATMENT FOR\nAUTOMOTIVE COMPONENTS",
    image: "/car-accessories.png",
    alt: "Automotive components",
    description:
      "We offer advanced heat treatment services for automotive parts such as gears, shafts, and fasteners to enhance durability, wear resistance, and fatigue life. Trusted by OEMs and tier-one suppliers across the Indian automotive industry.",
    question: "What automotive parts can be heat treated?",
    answer:
      "We specialize in hardening components such as camshafts, differential gears, drive shafts to meet performance demands.",
  },
  {
    title: "PRECISION THERMAL PROCESSING\nFOR AEROSPACE PARTS",
    image: "/airplane.png",
    alt: "Aerospace industry",
    description:
      "Shiv Heat Tech provides high-precision vacuum and cryogenic treatment for aerospace components requiring exceptional strength, dimensional stability, tolerances, and structural integrity for critical parts. Ideal for turbines, landing gear, engine components, and aerospace fasteners.",
    question: "What aerospace components benefit from heat treatment?",
    answer:
      "Landing gear, structural fasteners, high-speed bearings are commonly treated to ensure flight reliability.",
  },
  {
    title: "INDUSTRIAL HEAT TREATMENT FOR\nHEAVY ENGINEERING",
    image: "/gears-cogwheels.png",
    alt: "Heavy engineering components",
    description:
      "We deliver robust thermal processing for large-scale components in the heavy engineering sector. Processes like vacuum hardening enhance wear resistance, structural stability and fatigue life. Perfect for industrial shafts, hydraulic parts, and machine bases.",
    question: "Which heavy engineering parts need thermal treatment?",
    answer:
      "Large gears and machine parts, and load-bearing frames benefit from normalized and stress-relieved treatments.",
  },
  {
    title: "HEAT TREATMENT SERVICES\nFOR RAILWAYS",
    image: "/train.png",
    alt: "Railway industry",
    description:
      "Our specialized treatments enhance the durability of railway components operating under extreme stress. Processes like induction hardening and tempering improve toughness and wear resistance, crucial for brake discs, couplings, brake pads, and rolling stock axles/wheels.",
    question: "What railway parts are typically heat treated?",
    answer:
      "Axles, wheels, shafts, and coupling components require heat treatment to withstand high load cycles and abrasion.",
  },
  {
    title: "CORROSION-RESISTANT HEAT\nTREATMENT FOR OIL & GAS",
    image: "/oil-platform.png",
    alt: "Oil and gas industry",
    description:
      "We provide thermal solutions for oilfield equipment exposed to harsh pressure, salt, and corrosive conditions. Vacuum and cryogenic treatments improve corrosion resistance and mechanical properties. Suitable for valves, drilling tools, couplings, and wellhead components.",
    question: "How does heat treatment help in oil and gas?",
    answer:
      "Corrosion resistance and corrosion resistance, extending the service life of downhole and surface equipment.",
  },
  {
    title: "TOOL & DIE HARDENING FOR MAXIMUM\nPERFORMANCE",
    image: "/mechanical-screws.png",
    alt: "Precision tools and dies",
    description:
      "Our heat treatment processes improve the hardness, toughness, and wear resistance of precision tools and dies. Ideal for cutting tools, forging dies, stamping punches, and forming tools. Processes include vacuum hardening, tempering, and cryogenic stabilization.",
    question: "Why is heat treatment important for tooling?",
    answer:
      "It helps maintain edge sharpness, prevents cracking under stress, and ensures dimensional stability in specific use.",
  },
]

export function IndustriesSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex justify-center">
            <div className="text-xs sm:text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.2rem] text-black font-bold mb-2">
              INDUSTRIES WE SERVE
            </div>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#000000] mb-4 leading-snug">
            Shaping the Core of Critical Components
          </h2>
          <p className="text-[#666666] max-w-2xl sm:max-w-4xl text-sm sm:text-lg mx-auto">
            Shiv Heat tech Bharat Pvt Ltd provides solutions to leading
            manufacturers across sectors such as:
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <Card
              key={index}
              className="border py-4  rounded-none border-gray-200 hover:shadow-lg transition-shadow"
            >
              <CardContent className="px-0">
                <h3 className="px-4 m-4 sm:m-6 font-bold text-[#000000] mb-4 text-sm sm:text-base lg:text-[1rem] whitespace-pre-line border-l-[3px] border-[#cc3f27] leading-5">
                  {industry.title}
                </h3>

                <div className="my-4 sm:my-6 px-4 sm:px-6">
                  <Image
                    src={industry.image || "/placeholder.svg"}
                    alt={industry.alt}
                    width={407}
                    height={213}
                    className="w-full h-40 sm:h-48 md:h-52 lg:h-56 object-cover"
                  />
                </div>

                <div className="border-1 relative border-[#666666]">
                  <div className="absolute right-0 -top-[3px] w-10 h-[3px] bg-[#cc3f27]"></div>
                </div>
<div className=" flex flex-col gap-2">
  <div className=" min-h-0 lg:min-h-[160px]  " >
<p className="text-[#444444] mt-4 px-4 sm:px-6 py-2 text-sm sm:text-base mb-4">
                  {industry.description}
                </p>
  </div>
<div>
 <p className="font-bold text-base sm:text-lg px-4 sm:px-6  text-[#000000]">
                  {industry.question}
                </p>
                <p className="text-[#444444] px-4 sm:px-6 pb-4 text-sm sm:text-base">
                  {industry.answer}
                </p>
</div>
               
</div>
                
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
