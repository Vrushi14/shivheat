// import { Header } from "@/components/layout/header"
// import { Footer } from "@/components/layout/footer"
// import { Button } from "@/components/ui/button"

// export default function ContactPage() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Header />

//       <div className="relative h-94 bg-slate-900 flex items-center justify-center">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage: "url('/images/shivhero.png')",
//           }}
//         />
//         <div className="absolute inset-0 bg-slate-900/60" />
//          <div className="relative z-10 w-full">
//           <h1 className="mx-28 font-medium md:max-w-xl text-left text-[4rem] text-white leading-20">
//             CONTACT US
//           </h1>
//         </div>
//       </div>

//       <div className="py-16 bg-gray-50">
//         <div className="container mx-auto px-8">
//           <div className="grid lg:grid-cols-2 gap-16">
//             {/* Left Column - Contact Information */}
//             <div className=" mt-10">
//               <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-8 leading-tight">
//                 We are always ready to help you and answer your questions
//               </h2>

//               <div className="space-y-8">
//                 <div>
//                   <h3 className="text-[2rem] font-bold text-[#000000] mb-4">Vadodara</h3>
//                   <p className="text-[#000000] text-[2rem] font-normal   mb-6">
//                     Plot No 70, Savli GIDC,
//                     <br />
//                     Manjusar Vadodara - 391775
//                   </p>
//                 </div>

//                 <div>
//                   <h3 className="text-[2rem] font-bold text-[#000000] mb-2">Phone</h3>
//                   <p className="text-[#000000] text-[2rem] font-normal   mb-6">+91 8153071978</p>
//                 </div>

//                 <div>
//                   <h3 className="text-[2rem] font-bold text-[#000000] mb-4">Email</h3>
//                   <p className="text-[#CC3F27] leading-5 font-normal text-[2rem]  mb-1">sales@shivheattech.com</p>
//                   <p className="text-[#000000] text-[2rem] font-normal   mb-6">www.shivheattech.com</p>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Contact Form */}
//             <div className="bg-[#F3F3F3] p-8 rounded-lg shadow-sm">
//               <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-8">Get in Touch</h2>

//               <form className="space-y-6 py-6">
//                 <div>
//                   <label className="block text-[1rem] text-[#444444] font-bold mb-2">Full Name</label>
//                   <input
//                     type="text"
//                     className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
//                     placeholder="Enter your full name"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-[1rem] text-[#444444] font-bold mb-2">Email</label>
//                   <input
//                     type="email"
//                     className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
//                     placeholder="Enter your email address"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-[1rem] text-[#444444] font-bold mb-2">Subject</label>
//                   <input
//                     type="text"
//                     className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
//                     placeholder="Enter subject"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-[1rem] text-[#444444] font-bold mb-2">Message</label>
//                   <textarea
//                     rows={6}
//                     className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
//                     placeholder="Enter your message"
//                   />
//                 </div>

//                 <Button className="bg-[#CC3F27] rounded-none hover:bg-[#CC3F27] text-white px-8 py-6 cursor-pointer  text-[1rem] font-bold uppercase tracking-wide">
//                   SEND A MESSAGE
//                 </Button>
//               </form>
//             </div>
//           </div>
//           <div className="mt-20 bg-[#d9d9d9] w-full h-[450px] ">

//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   )
// }

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="relative h-64 sm:h-80 md:h-96 bg-slate-900 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/shivhero.png')",
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="relative z-10 w-full">
          <h1 className="px-6 sm:px-12 md:mx-28 font-medium md:max-w-xl text-left text-3xl sm:text-5xl md:text-[4rem] text-white leading-snug sm:leading-tight md:leading-[5rem]">
            CONTACT US
          </h1>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            {/* Left Column - Contact Information */}
            <div className="mt-6 sm:mt-10">
              <h2 className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8 leading-snug md:leading-tight">
                We are always ready to help you and answer your questions
              </h2>

              <div className="space-y-6 sm:space-y-8">
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-[2rem] font-bold text-[#000000] mb-3 sm:mb-4">
                    Vadodara
                  </h3>
                  <p className="text-base sm:text-xl md:text-[2rem] text-[#000000] font-normal mb-4 sm:mb-6">
                    Plot No 70, Savli GIDC,
                    <br />
                    Manjusar Vadodara - 391775
                  </p>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl md:text-[2rem] font-bold text-[#000000] mb-2">
                    Phone
                  </h3>
                  <p className="text-base sm:text-xl md:text-[2rem] text-[#000000] font-normal mb-4 sm:mb-6">
                    +91 8153071978
                  </p>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl md:text-[2rem] font-bold text-[#000000] mb-3 sm:mb-4">
                    Email
                  </h3>
                  <p className="text-base sm:text-xl md:text-[2rem] text-[#CC3F27] font-normal mb-1">
                    sales@shivheattech.com
                  </p>
                  <p className="text-base sm:text-xl md:text-[2rem] text-[#000000] font-normal">
                    www.shivheattech.com
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-[#F3F3F3] p-6 sm:p-8 rounded-lg shadow-sm">
              <h2 className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8">
                Get in Touch
              </h2>

              <form className="space-y-4 sm:space-y-6 py-4 sm:py-6">
                <div>
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter subject"
                  />
                </div>

                <div>
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter your message"
                  />
                </div>

                <Button className="bg-[#CC3F27] rounded-none hover:bg-[#CC3F27] text-white px-6 sm:px-8 py-3 sm:py-6 cursor-pointer text-sm sm:text-base font-bold uppercase tracking-wide w-full sm:w-auto">
                  SEND A MESSAGE
                </Button>
              </form>
            </div>
          </div>

          {/* Map / Placeholder */}
          <div className="mt-12 sm:mt-20 bg-[#d9d9d9] w-full h-64 sm:h-[450px]" />
        </div>
      </div>

      <Footer />
    </div>
  )
}
