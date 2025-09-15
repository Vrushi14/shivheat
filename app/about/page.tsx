"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Leaf,
  HandCoins,
  Timer,
  BadgeCheck,
} from "lucide-react";

// Simple, dependency-free carousel
function InfrastructureCarousel() {
  const slides = [
    "/images/infrastructure-1.jpg",
    "/images/infrastructure-2.jpg",
    "/images/infrastructure-3.jpg",
  ];

  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      <div className="overflow-hidden bg-[#f3f3f3]">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((src, i) => (
            <div key={i} className="min-w-full h-[520px] bg-[#f3f3f3]">
              <img
                src={src}
                alt={`Infrastructure ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Left/Right controls */}
      <button
        aria-label="Previous slide"
        onClick={prev}
        className="absolute left-3 cursor-pointer top-1/2 -translate-y-1/2 grid place-items-center h-9 w-9 border border-[#666666] shadow-sm bg-white"
      >
        <ChevronLeft className="h-5 w-5 text-[#cc3f27]" />
      </button>
      <button
        aria-label="Next slide"
        onClick={next}
        className="absolute right-3 cursor-pointer top-1/2 -translate-y-1/2 grid place-items-center h-9 w-9 border border-[#666666] shadow-sm bg-white"
      >
        <ChevronRight className="h-5 w-5 text-[#cc3f27]" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <span
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={[
              "h-2.5 w-2.5 rounded-full cursor-pointer",
              i === index ? "bg-neutral-800" : "bg-neutral-300 hover:bg-neutral-400",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="relative h-96 bg-gradient-to-r from-slate-900 to-blue-900 flex items-center justify-start px-20 ">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/images/shivhero.png')",
          }}
        />
        <div className="relative z-10">
          <h1 className="text-6xl font-normal text-left leading-[4.5rem] tracking-tight  font-helvetica-neue text-white ">ABOUT US</h1>
        </div>
      </section>

      <section className=" bg-white">
        <div className=" ">
          <div className="flex gap-12">
             <div className="bg-gray-200 h-[550px] w-[40%] "></div>


            <div className=" mt-5 col-span-1 w-[640px] ">
              <h2 className="text-[45px] tracking-tighter font-bold text-[#000000]">Shiv Heat-Tech (Bharat) Pvt Ltd</h2>
              <p className="text-[32px] leading-[2rem] font-light text-[#000000] font-helvetica-neue">
                "Innovative Solutions in Vacuum Heat Treatment Technology"
              </p>

              <div className="space-y-2 tracking-tight leading-[2rem] mt-4 text-lg text-[#444444] font-light">
                <p>
                  Nestled in the industrial hub of Vadodara, Gujarat, Shiv Heat-Tech (Bharat) Pvt Ltd stands as a
                  trailblazer in the Vacuum Heat Treatment Industry. With an unwavering focus on quality and innovation,
                  we adhere strictly to international standards and robust testing protocols, delivering services that
                  redefine excellence.
                </p>

                <p>
                  Operated by a highly trained team, our infrastructure enables us to meet diverse customer needs with
                  precision and efficiency. Vacuum Heat Treatment technology plays a pivotal role in our operations,
                  ensuring the highest standards of quality and performance across all applications.
                </p>
              </div>

              <div className="mt-4">
                <p className="font-medium text-[#000000] text-[1rem]">Our State-of-the-Art Infrastructure includes:</p>
                <div className=" py-4 flex gap-8 items-center ">
                  <div className="flex items-start gap-3">
                    <div className="w-[3px] h-8 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
                    <span className="text-[#444444] text-[1rem] font-light tracking-tight leading-tight ">Energy-efficient, eco-friendly vacuum furnaces</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-[3px] h-8 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
                    <span className="text-[#444444] text-[1rem] font-light tracking-tight leading-tight ">Advanced automation systems</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-[3px] h-8 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
                    <span className="text-[#444444] text-[1rem] font-light tracking-tight leading-tight ">Imported high-performance equipment</span>
                  </div>
                </div>
              </div>
            </div>

           
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Our Mission */}
            <div className="text-center border border-[#DEDEDE] px-4 py-8 space-y-4">
              <div className="w-24 h-24 mb-6">
                <svg className="w-full h-full text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-[2rem] font-normal text-left text-[#000000] font-helvetica-neue">Our Mission</h3>
              <p className="text-[#444444] text-[1rem] font-light text-left leading-relaxed py-2">
                To be a global leader in vacuum heat treatment solutions by consistently delivering eco-friendly,
                energy-efficient, and innovative services. We strive to set the benchmark for excellence in vacuum heat
                treatment, offering advanced solutions that meet the highest international standards.
              </p>
            </div>

            {/* Our Vision */}
            <div className="text-center border border-[#DEDEDE] px-4 py-8 space-y-4">
              <div className="w-24 h-24 mb-6">
                <svg className="w-full h-full text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-[2rem] font-normal text-left text-[#000000] font-helvetica-neue">Our Vision</h3>
              <p className="text-[#444444] text-[1rem] font-light text-left leading-relaxed py-2">
                To achieve customer satisfaction through state-of-the-art technology, world-class quality and unmatched service delivery standards. We listen to our clients’ needs and tailor our services to provide optimal results, ensuring satisfaction and long-term partnerships.

              </p>
            </div>

            {/* Our Impact */}
            <div className="text-center border border-[#DEDEDE] px-4 py-8 space-y-4">
              <div className="w-24 h-24 mb-6">
                <svg className="w-full h-full text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-[2rem] font-normal text-left text-[#000000] font-helvetica-neue">Our Impact</h3>
              <p className="text-[#444444] text-[1rem] font-light text-left leading-relaxed py-2">
                Our innovative services improve the performance and longevity of treated components, resulting in greater productivity and reduced downtime. As pioneers in the field, we contribute to the advancement of vacuum heat treatment technologies, setting new standards for the industry. 
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f3f3f3]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2  items-start">
            <div className="bg-[#d9d9d9] h-[478px] w-[478px]"></div>

            <div className=" px-4 mt-10">
              <h3 className="text-[2rem] font-bold text-[#000000] font-helvetica-neue">Jay Prakash Mishra</h3>
              <p className="text-2xl mt-1 text-[#000000] font-medium">Company Director</p>

              <p className="text-[#444444] text-2xl font-light mt-6 leading-snug">
                Under the visionary leadership of Mr. Jay Prakash Mishra, our Director, the company has harnessed
                state-of-the-art technologies and imported equipment to offer unparalleled solutions. With decades of
                expertise and a passion for innovation, he has pioneered the integration of cutting edge Vacuum Heat
                Treatment technology into the company's core operations.
              </p>
            </div>
          </div>
        </div>
      </section>

       <section className="py-16 bg-white">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center text-[#000000]">
          Our Infrastructure
        </h2>
        <div className="mt-8 px-4">
          <InfrastructureCarousel />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-[2.815rem] font-bold tracking-tight text-center text-[#000000]">
            Why Choose Us ?
          </h2>

          {/* sub copy */}
          <p className="text-[1rem] leading-7 font-normal text-center text-[#444444]">
            With Vacuum Heat Treatment technology at the heart of our services, we ensure:
          </p>

          {/* chips with separators */}
          <div className="mt-3 flex flex-wrap leading-7 items-center justify-center gap-6 text-[1rem] text-[#444444]">
            <span className="inline-flex items-center gap-2">
              <span className="" />
              Energy‑efficient, eco‑friendly vacuum furnaces
            </span>
            {/* <span className="text-[#CC3F27] select-none">|</span> */}
            <span className="inline-flex items-center gap-6">
              <span className="h-4 w-[3px] bg-[#CC3F27]" />
              Advanced automation systems
            </span>
            {/* <span className="text-[#CC3F27] select-none">|</span> */}
            <span className="inline-flex items-center gap-6">
              <span className="h-4 w-[3px] bg-[#CC3F27]" />
              Imported high‑performance equipment
            </span>
          </div>

          {/* icon row */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="text-center">
              <Award className="h-36 w-36 mx-auto stroke-[#EB2228]" />
              <p className="mt-4 text-[1.25rem] font-normal text-center  text-[#000000]">
                Expertise backed by years of industry experience
              </p>
            </div>
            <div className="text-center">
              <Leaf className="h-36 w-36 mx-auto stroke-[#EB2228]" />
              <p className="mt-4 text-[1.25rem] px-4 font-normal text-center  text-[#000000]">Eco‑friendly operations</p>
            </div>
            <div className="text-center">
              <HandCoins className="h-36 w-36 mx-auto stroke-[#EB2228]" />
              <p className="mt-4 text-[1.25rem] px-4 font-normal text-center  text-[#000000]">Competitive pricing</p>
            </div>
            <div className="text-center">
              <Timer className="h-36 w-36 mx-auto stroke-[#EB2228]" />
              <p className="mt-4 text-[1.25rem] px-4 font-normal text-center  text-[#000000]">Fastest delivery time</p>
            </div>
            <div className="text-center">
              <BadgeCheck className="h-36 w-36 mx-auto stroke-[#EB2228]" />
              <p className="mt-4 text-[1.25rem] font-normal px-4  text-center  text-[#000000]">Consistent Quality</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
