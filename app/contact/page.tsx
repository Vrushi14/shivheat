// import { Header } from "@/components/layout/header"
// import { Footer } from "@/components/layout/footer"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Phone, Mail, MapPin } from "lucide-react"

// export default function ContactPage() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Header />
//       <div className="py-20">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
//             <p className="text-gray-600 mb-12">Get in touch with our team for your heat treatment needs</p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-12">
//             <Card>
//               <CardContent className="p-8">
//                 <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
//                 <form className="space-y-6">
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Name</label>
//                     <input type="text" className="w-full p-3 border border-gray-300 rounded-lg" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Email</label>
//                     <input type="email" className="w-full p-3 border border-gray-300 rounded-lg" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Message</label>
//                     <textarea rows={5} className="w-full p-3 border border-gray-300 rounded-lg"></textarea>
//                   </div>
//                   <Button className="w-full bg-red-600 hover:bg-red-700">Send Message</Button>
//                 </form>
//               </CardContent>
//             </Card>

//             <div className="space-y-8">
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4">
//                     <Phone className="w-8 h-8 text-red-600" />
//                     <div>
//                       <h3 className="font-bold">Phone</h3>
//                       <p className="text-gray-600">+91 81308 71878</p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4">
//                     <Mail className="w-8 h-8 text-red-600" />
//                     <div>
//                       <h3 className="font-bold">Email</h3>
//                       <p className="text-gray-600">sales@shivheattech.com</p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4">
//                     <MapPin className="w-8 h-8 text-red-600" />
//                     <div>
//                       <h3 className="font-bold">Address</h3>
//                       <p className="text-gray-600">
//                         Plot No.70, Shed GDC, Manjusar,
//                         <br />
//                         Vadodara - 391775
//                       </p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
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

      <div className="relative h-94 bg-slate-900 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/shivhero.png')",
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
         <div className="relative z-10 w-full">
          <h1 className="mx-28 font-medium md:max-w-xl text-left text-[4rem] text-white leading-20">
            CONTACT US
          </h1>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column - Contact Information */}
            <div className=" mt-10">
              <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-8 leading-tight">
                We are always ready to help you and answer your questions
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-[2rem] font-bold text-[#000000] mb-4">Vadodara</h3>
                  <p className="text-[#000000] text-[2rem] font-normal   mb-6">
                    Plot No 70, Savli GIDC,
                    <br />
                    Manjusar Vadodara - 391775
                  </p>
                </div>

                <div>
                  <h3 className="text-[2rem] font-bold text-[#000000] mb-2">Phone</h3>
                  <p className="text-[#000000] text-[2rem] font-normal   mb-6">+91 8153071978</p>
                </div>

                <div>
                  <h3 className="text-[2rem] font-bold text-[#000000] mb-4">Email</h3>
                  <p className="text-[#CC3F27] leading-5 font-normal text-[2rem]  mb-1">sales@shivheattech.com</p>
                  <p className="text-[#000000] text-[2rem] font-normal   mb-6">www.shivheattech.com</p>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-[#F3F3F3] p-8 rounded-lg shadow-sm">
              <h2 className="text-[2.8125rem] font-bold text-[#000000] mb-8">Get in Touch</h2>

              <form className="space-y-6 py-6">
                <div>
                  <label className="block text-[1rem] text-[#444444] font-bold mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-[1rem] text-[#444444] font-bold mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label className="block text-[1rem] text-[#444444] font-bold mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter subject"
                  />
                </div>

                <div>
                  <label className="block text-[1rem] text-[#444444] font-bold mb-2">Message</label>
                  <textarea
                    rows={6}
                    className="w-full p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none"
                    placeholder="Enter your message"
                  />
                </div>

                <Button className="bg-[#CC3F27] rounded-none hover:bg-[#CC3F27] text-white px-8 py-6 cursor-pointer  text-[1rem] font-bold uppercase tracking-wide">
                  SEND A MESSAGE
                </Button>
              </form>
            </div>
          </div>
          <div className="mt-20 bg-[#d9d9d9] w-full h-[450px] ">

          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}