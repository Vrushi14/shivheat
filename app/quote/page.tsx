"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

export default function QuotePage() {
  const [sizeType, setSizeType] = useState<"round" | "linear">("round");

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
            REQUEST A QUOTE
          </h1>
        </div>
      </div>

      {/* Quote Form Section */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Product Information Section */}
            <div className="bg-[#F3F3F3] p-6 sm:p-8 rounded-lg shadow-sm mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8">
                Product Information
              </h2>

              <form className="space-y-4 sm:space-y-6">
                {/* Steel Grade and Size */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Steel Grade
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>

                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Size
                    </label>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setSizeType("round")}
                        className={`flex-1 p-3 sm:p-4 ${
                          sizeType === "round"
                            ? "bg-white border-2 border-[#CC3F27]"
                            : "bg-white"
                        } transition-all duration-300 hover:border-[#CC3F27]`}
                      >
                        Round
                      </button>
                      <button
                        type="button"
                        onClick={() => setSizeType("linear")}
                        className={`flex-1 p-3 sm:p-4 ${
                          sizeType === "linear"
                            ? "bg-white border-2 border-[#CC3F27]"
                            : "bg-white"
                        } transition-all duration-300 hover:border-[#CC3F27]`}
                      >
                        Linear
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hardness Required and Quantity */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Hardness Required
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>

                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Quantity
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>
                </div>

                {/* Weight and Total Weight */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Weight /Pc (If Similar){" "}
                      <span className="text-xs text-gray-500">
                        Add up to 10 Pc
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        className="flex-1 p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      <button
                        type="button"
                        className="w-12 h-12 sm:w-14 sm:h-14 bg-white flex items-center justify-center text-2xl text-[#444444] hover:bg-gray-100 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Total Weight
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>
                </div>
              </form>
            </div>

            {/* Company Information Section */}
            <div className="bg-[#F3F3F3] p-6 sm:p-8 rounded-lg shadow-sm">
              <h2 className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8">
                Company Information
              </h2>

              <form className="space-y-4 sm:space-y-6">
                {/* Company Name and Contact Person */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>

                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>
                </div>

                {/* Contact No. and Email */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Contact No.
                    </label>
                    <input
                      type="tel"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>

                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                    placeholder=""
                  />
                </div>

                {/* Submit Button */}
                <div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button className="bg-[#CC3F27] rounded-none hover:bg-[#CC3F27] text-white px-6 sm:px-8 py-3 sm:py-6 cursor-pointer text-sm sm:text-base font-bold uppercase tracking-wide w-full sm:w-auto">
                      REQUEST QUOTE
                    </Button>
                  </motion.div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}