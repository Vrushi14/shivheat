"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteFormData } from "@/lib/validations/quote";
import { toast } from "sonner";

export default function QuotePage() {
  const [sizeType, setSizeType] = useState<"round" | "linear">("round");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      sizeType: "round",
    },
  });

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Quote request sent successfully! We'll get back to you soon.");
        reset();
        setSizeType("round");
      } else if (response.status === 429) {
        toast.error("Too many requests. Please try again later.");
      } else {
        toast.error(result.message || "Failed to send quote request. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to send quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSizeTypeChange = (type: "round" | "linear") => {
    setSizeType(type);
    setValue("sizeType", type);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="relative h-64 sm:h-80 md:h-96 bg-slate-900 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/shivhero.svg')",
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
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Product Information Section */}
              <div className="bg-[#F3F3F3] p-6 sm:p-8 rounded-lg shadow-sm mb-8">
                <h2 className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8">
                  Product Information
                </h2>

                <div className="space-y-4 sm:space-y-6">
                  {/* Steel Grade and Size */}
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Steel Grade
                      </label>
                      <input
                        type="text"
                        {...register("steelGrade")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.steelGrade && (
                        <p className="text-red-500 text-sm mt-1">{errors.steelGrade.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Size
                      </label>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => handleSizeTypeChange("round")}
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
                          onClick={() => handleSizeTypeChange("linear")}
                          className={`flex-1 p-3 sm:p-4 ${
                            sizeType === "linear"
                              ? "bg-white border-2 border-[#CC3F27]"
                              : "bg-white"
                          } transition-all duration-300 hover:border-[#CC3F27]`}
                        >
                          Linear
                        </button>
                      </div>
                      {errors.sizeType && (
                        <p className="text-red-500 text-sm mt-1">{errors.sizeType.message}</p>
                      )}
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
                        {...register("hardnessRequired")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.hardnessRequired && (
                        <p className="text-red-500 text-sm mt-1">{errors.hardnessRequired.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Quantity
                      </label>
                      <input
                        type="text"
                        {...register("quantity")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.quantity && (
                        <p className="text-red-500 text-sm mt-1">{errors.quantity.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Weight and Total Weight */}
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Weight /Pc 
                        <span className="text-xs ml-2 text-gray-500">
                          ( If Similar )
                        </span>
                      </label>
                      <input
                        type="text"
                        {...register("weightPerPiece")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.weightPerPiece && (
                        <p className="text-red-500 text-sm mt-1">{errors.weightPerPiece.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Total Weight
                         <span className="text-xs ml-2 text-gray-500">
                          ( if job is not similar )
                        </span>
                      </label>
                      <input
                        type="text"
                        {...register("totalWeight")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.totalWeight && (
                        <p className="text-red-500 text-sm mt-1">{errors.totalWeight.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Information Section */}
              <div className="bg-[#F3F3F3] p-6 sm:p-8 rounded-lg shadow-sm">
                <h2 className="text-2xl sm:text-3xl md:text-[2.8125rem] font-bold text-[#000000] mb-6 sm:mb-8">
                  Company Information
                </h2>

                <div className="space-y-4 sm:space-y-6">
                  {/* Company Name and Contact Person */}
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        {...register("companyName")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.companyName && (
                        <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        {...register("contactPerson")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.contactPerson && (
                        <p className="text-red-500 text-sm mt-1">{errors.contactPerson.message}</p>
                      )}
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
                        {...register("contactNumber")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.contactNumber && (
                        <p className="text-red-500 text-sm mt-1">{errors.contactNumber.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        {...register("email")}
                        className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                        placeholder=""
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm sm:text-base text-[#444444] font-bold mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      {...register("message")}
                      className="w-full p-3 sm:p-4 bg-white focus:ring-2 focus:ring-[#CC3F27] focus:border-transparent outline-none transition-all duration-300"
                      placeholder=""
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-[#CC3F27] rounded-none hover:bg-[#CC3F27] text-white px-6 sm:px-8 py-3 sm:py-6 cursor-pointer text-sm sm:text-base font-bold uppercase tracking-wide w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "SENDING..." : "REQUEST QUOTE"}
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
