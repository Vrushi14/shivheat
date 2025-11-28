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

"use client";

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { contactSchema, type ContactFormData } from "@/lib/validations/contact"
import { toast } from "sonner"
import { useState } from "react"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        reset();
      } else if (response.status === 429) {
        toast.error("Too many requests. Please try again later.");
      } else {
        toast.error(result.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <motion.div 
        className="relative h-64 sm:h-80 md:h-96 bg-slate-900 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/shivhero.svg')",
          }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <motion.div 
          className="relative z-10 w-full"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="px-6 sm:px-12 md:mx-28 font-medium md:max-w-xl text-left text-3xl sm:text-5xl md:text-[4rem] text-white leading-snug sm:leading-tight md:leading-[5rem]">
            CONTACT US
          </h1>
        </motion.div>
      </motion.div>

      {/* Contact Section */}
      <motion.div 
        className="py-12 sm:py-16 bg-gray-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            {/* Left Column - Contact Information */}
            <motion.div 
              className="mt-6 sm:mt-10"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.h2 
                className="text-xl sm:text-2xl md:text-[1.875rem] font-bold text-[#000000] mb-6 sm:mb-8 leading-snug md:leading-tight"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                We are always ready to help you and answer your questions
              </motion.h2>

              <div className="space-y-6 sm:space-y-8">
                {[
                  {
                    title: "Vadodara",
                    content: "Plot No 70, Savli GIDC,\nManjusar Vadodara - 391775"
                  },
                  {
                    title: "Phone",
                    content1: "Managing Director",
                    content2: "+91 815 307 1978",
                    content3: "Relationship Manager",
                    content4: "+91 927 430 4223",
                  },
                  {
                    title: "Email",
                    content: "sales@shivheattech.com\naccounts@shivheattech.com\ninfo@shivheattech.com\ninquiry@shivheattech.com\nwww.shivheattech.com"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                  >
                    <h3 className="text-lg sm:text-xl md:text-[1.25rem] font-bold text-[#000000] mb-2 sm:mb-4">
                      {item.title}
                    </h3>
                    {item.title === "Email" ? (
                      <div>
                        <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal mb-1">
                          sales@shivheattech.com
                        </p>
                        <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal mb-1">
                          accounts@shivheattech.com
                        </p>
                        <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal mb-1">
                          info@shivheattech.com
                        </p>
                        <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal mb-1">
                          inquiry@shivheattech.com
                        </p>
                        <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal">
                          www.shivheattech.com
                        </p>
                      </div>
                    ) : item.title === "Phone" ? (
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal">
                            {item.content1}
                          </p>
                          <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal">
                            {item.content2}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal">
                            {item.content3}
                          </p>
                          <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal">
                            {item.content4}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm sm:text-base md:text-[1rem] text-[#000000] font-normal mb-4 sm:mb-6 whitespace-pre-line">
                        {item.content}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div 
              className="bg-[#F3F3F3] p-6 sm:p-8 rounded-lg shadow-sm"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.h2 
                className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Get in Touch
              </motion.h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6 py-4 sm:py-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Full Name
                  </label>
                  <motion.input
                    type="text"
                    {...register("fullName")}
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your full name"
                    whileFocus={{ scale: 1.02 }}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Email
                  </label>
                  <motion.input
                    type="email"
                    {...register("email")}
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your email address"
                    whileFocus={{ scale: 1.02 }}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Subject
                  </label>
                  <motion.input
                    type="text"
                    {...register("subject")}
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter subject"
                    whileFocus={{ scale: 1.02 }}
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Message
                  </label>
                  <motion.textarea
                    rows={5}
                    {...register("message")}
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your message"
                    whileFocus={{ scale: 1.02 }}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#CC3F27] rounded-none hover:bg-[#CC3F27] text-white px-6 sm:px-8 py-3 sm:py-6 cursor-pointer text-sm sm:text-base font-bold uppercase tracking-wide w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "SENDING..." : "SEND A MESSAGE"}
                    </Button>
                  </motion.div>
                </motion.div>
              </form>
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.div 
            className="mt-12 sm:mt-16 md:mt-20"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
           <iframe src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d118052.56464122456!2d73.12249297522015!3d22.385979334018575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e0!4m0!4m5!1s0x395fcdeb7f791de3%3A0x1757471f9c28baf5!2sShiv%20Heat-Tech%20(Bharat)%20Pvt.%20Ltd.!3m2!1d22.446151699999998!2d73.2191983!5e0!3m2!1sen!2sin!4v1764334422061!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full rounded-lg shadow-md"
            />
          </motion.div>
         
        </div>
      </motion.div>

      <Footer />
    </div>
  )
}
