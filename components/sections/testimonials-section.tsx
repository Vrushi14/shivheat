// "use client"

// import { useEffect, useState } from "react"
// import { Card, CardContent } from "@/components/ui/card"
// import Image from "next/image"

// const testimonials = [
//   {
//     id: 1,
//     name: "Ravi Patel",
//     role: "Head of Operations, Tandem Pvt Ltd.",
//     avatar: "/testimonial-avatar.png",
//     logo: "/tandem-logo.png",
//     quote: "Exceptional quality and reliability every time.",
//     feedback:
//       "We’ve been working with Shiv Heat Tech for over five years, and their consistency in quality and turnaround time is unmatched. Their vacuum hardening and stress-relieving services have significantly improved the performance of our precision components. A truly dependable partner in our supply chain.",
//   },
//   {
//     id: 2,
//     name: "Anita Sharma",
//     role: "Senior Engineer, MechSolutions",
//     avatar: "/testimonial-avatar.png",
//     logo: "/tandem-logo.png",
//     quote: "Precision that makes a difference.",
//     feedback:
//       "Shiv Heat Tech has transformed our production reliability. Their expertise in heat treatment ensures our components always perform under extreme conditions. Highly recommend their services.",
//   },
//   {
//     id: 3,
//     name: "Karan Mehta",
//     role: "Production Manager, AutoTech Ltd.",
//     avatar: "/testimonial-avatar.png",
//     logo: "/tandem-logo.png",
//     quote: "Dependable and efficient partnership.",
//     feedback:
//       "Working with Shiv Heat Tech means peace of mind. Their process control and commitment to quality are unparalleled. We’ve seen significant improvement in product durability.",
//   },
//   {
//     id: 4,
//     name: "Priya Verma",
//     role: "Director, EngiWorks Pvt Ltd.",
//     avatar: "/testimonial-avatar.png",
//     logo: "/tandem-logo.png",
//     quote: "Game-changing expertise.",
//     feedback:
//       "Their vacuum hardening process has set a new benchmark for us. Shiv Heat Tech is an indispensable partner in our operations, consistently delivering top-notch results.",
//   },
//   {
//     id: 5,
//     name: "Arjun Singh",
//     role: "Operations Head, SteelForm Industries",
//     avatar: "/testimonial-avatar.png",
//     logo: "/tandem-logo.png",
//     quote: "Trusted partner for years.",
//     feedback:
//       "We’ve collaborated with Shiv Heat Tech for over a decade. Their dedication to precision and reliability ensures we meet our production goals every time.",
//   },
// ]

// export function TestimonialsSection() {
//   const [current, setCurrent] = useState(0)

//   // Auto scroll every 5s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % testimonials.length)
//     }, 5000)
//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <section className="py-16 bg-white">
//       <div className="container mx-auto px-4">
//         <Card className="border rounded-none p-0 border-gray-200 shadow-sm overflow-hidden">
//           <CardContent className="flex flex-col md:flex-row p-0">
//             {/* Left Section */}
//             <div className="w-full md:w-[36%] bg-[#EDEFED] px-8 pt-10 pb-24 flex flex-col justify-center border-r border-gray-200">
//               <div className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-1 border-[0.15rem] text-black font-bold mb-2">
//                 TESTIMONIALS
//               </div>
//               <h2 className="text-5xl font-bold leading-snug text-black mb-4">
//                 Proven Results.
//                 <br />
//                 Real Feedback.
//               </h2>
//               <p className="text-[#666666] text-sm leading-10">
//                 Hear from manufacturers and engineers who rely on Shiv Heat Tech
//                 for precision, performance, and consistency.
//               </p>
//             </div>

//             {/* Right Section */}
//             <div className="w-full md:w-[60%] px-8 py-14 flex flex-col justify-between relative">
//               {/* Slider Container */}
//               <div className="overflow-hidden">
//                 <div
//                   className="flex transition-transform duration-700 ease-in-out"
//                   style={{
//                     transform: `translateX(-${current * 100}%)`,
//                   }}
//                 >
//                   {testimonials.map((t) => (
//                     <div
//                       key={t.id}
//                       className="w-full flex-shrink-0 flex items-start gap-6"
//                     >
//                       {/* Avatar */}
//                       <Image
//                         src={t.avatar}
//                         alt={t.name}
//                         width={97}
//                         height={97}
//                         className="rounded-full"
//                       />

//                       {/* Testimonial Content */}
//                       <div className="flex-1 md:max-w-[70%] mt-6">
//                         <div className="flex items-center justify-between mb-4">
//                           <div>
//                             <h4 className="font-bold text-lg text-[#000000]">
//                               {t.name}
//                             </h4>
//                             <p className="text-sm text-[#666666]">{t.role}</p>
//                           </div>
//                           <Image
//                             src={t.logo}
//                             alt="logo"
//                             width={80}
//                             height={24}
//                           />
//                         </div>

//                         <blockquote className="text-lg pt-4 font-medium text-[#060606] mb-4">
//                           “{t.quote}”
//                         </blockquote>
//                         <p className="text-sm md:max-w-[37rem] text-[#444444]">
//                           {t.feedback}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Dots */}
//               <div className="flex justify-end gap-2">
//                 {testimonials.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setCurrent(index)}
//                     className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
//                       current === index ? "bg-red-600" : "bg-gray-300"
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </section>
//   )
// }

"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Ravi Patel",
    role: "Head of Operations, Tandem Pvt. Ltd.",
    avatar: "/testimonial-avatar.png",
    logo: "/tandem-logo.png",
    quote: "Exceptional quality and reliability every time.",
    feedback:
      "We’ve been working with Shiv Heat Tech for over five years, and their consistency in quality and turnaround time is unmatched. Their vacuum hardening and stress-relieving services have significantly improved the performance of our precision components, making them a truly dependable partner in our supply chain.",
  },
  {
    id: 2,
    name: "Anita Sharma",
    role: "Senior Engineer, MechSolutions",
    avatar: "/testimonial-avatar.png",
    logo: "/tandem-logo.png",
    quote: "Precision that makes a difference.",
    feedback:
      "Shiv Heat Tech has transformed our production reliability. Their expertise in heat treatment ensures our components always perform under extreme conditions. Highly recommend their services.",
  },
  {
    id: 3,
    name: "Karan Mehta",
    role: "Production Manager, AutoTech Ltd.",
    avatar: "/testimonial-avatar.png",
    logo: "/tandem-logo.png",
    quote: "Dependable and efficient partnership.",
    feedback:
      "Working with Shiv Heat Tech means peace of mind. Their process control and commitment to quality are unparalleled. We’ve seen significant improvement in product durability.",
  },
  {
    id: 4,
    name: "Priya Verma",
    role: "Director, EngiWorks Pvt. Ltd.",
    avatar: "/testimonial-avatar.png",
    logo: "/tandem-logo.png",
    quote: "Game-changing expertise.",
    feedback:
      "Their vacuum hardening process has set a new benchmark for us. Shiv Heat Tech is an indispensable partner in our operations, consistently delivering top-notch results.",
  },
  {
    id: 5,
    name: "Arjun Singh",
    role: "Operations Head, SteelForm Industries",
    avatar: "/testimonial-avatar.png",
    logo: "/tandem-logo.png",
    quote: "Trusted partner for years.",
    feedback:
      "We’ve collaborated with Shiv Heat Tech for over a decade. Their dedication to precision and reliability ensures we meet our production goals every time.",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  // Auto scroll every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <Card className="border rounded-none p-0 border-gray-200 shadow-sm overflow-hidden">
          <CardContent className="flex flex-col md:flex-row p-0">
            {/* Left Section */}
            <div className="w-full md:w-[36%] bg-[#EDEFED] px-6 sm:px-8 pt-8 sm:pt-10 pb-12 sm:pb-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-200 text-center md:text-left">
              <div className="text-xs sm:text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-1 border-0 md:border-[0.15rem] text-black font-bold mb-2 inline-block">
                TESTIMONIALS
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug text-black mb-4">
                Proven Results.
                <br />
                Real Feedback.
              </h2>
              <p className="text-[#666666] text-sm sm:text-base leading-7 sm:leading-10">
                Hear from manufacturers and engineers who rely on Shiv Heat Tech
                for precision, performance, and consistency.
              </p>
            </div>

            {/* Right Section */}
            <div className="w-full md:w-[64%] px-4 sm:px-8 py-8 sm:py-14 flex flex-col justify-between relative">
              {/* Slider Container */}
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{
                    transform: `translateX(-${current * 100}%)`,
                  }}
                >
                  {testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="w-full flex-shrink-0 flex flex-col sm:flex-row items-start gap-4 sm:gap-6"
                    >
                      {/* Avatar */}
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={80}
                        height={80}
                        className="rounded-full"
                      />

                      {/* Testimonial Content */}
                      <div className="flex-1 mt-4 sm:mt-6">
                        <div className="flex flex-row sm:items-center justify-between mb-4 gap-3">
                          <div>
                            <h4 className="font-bold text-base sm:text-lg text-[#000000]">
                              {t.name}
                            </h4>
                            
                            <p className="text-xs sm:text-sm text-[#666666]">{t.role}</p>
                          </div>
                          {/* <Image
                            src={t.logo}
                            alt="logo"
                            width={70}
                            height={20}
                            className="mx-auto sm:mx-0"
                          /> */}
                        </div>

                        <blockquote className="text-base sm:text-lg pt-2 sm:pt-4 font-medium text-[#060606] mb-3 sm:mb-4">
                          “{t.quote}”
                        </blockquote>
                        <p className="text-sm sm:text-base text-[#444444]">
                          {t.feedback}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center md:justify-end gap-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                      current === index ? "bg-red-600" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
