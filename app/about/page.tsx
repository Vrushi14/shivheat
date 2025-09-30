"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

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
    <motion.div 
      className="relative w-full max-w-6xl mx-auto"
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="overflow-hidden bg-[#f3f3f3] rounded-lg">
        <motion.div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((src, i) => (
            <div key={i} className="min-w-full h-[520px] bg-[#f3f3f3]">
              <img
                src={src}
                alt={`Infrastructure ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Left/Right controls */}
      <motion.button
        aria-label="Previous slide"
        onClick={prev}
        className="absolute left-3 cursor-pointer top-1/2 -translate-y-1/2 grid place-items-center h-9 w-9 border border-[#666666] shadow-sm bg-white"
        whileHover={{ scale: 1.1, backgroundColor: "#f9fafb" }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <ChevronLeft className="h-5 w-5 text-[#cc3f27]" />
      </motion.button>
      <motion.button
        aria-label="Next slide"
        onClick={next}
        className="absolute right-3 cursor-pointer top-1/2 -translate-y-1/2 grid place-items-center h-9 w-9 border border-[#666666] shadow-sm bg-white"
        whileHover={{ scale: 1.1, backgroundColor: "#f9fafb" }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <ChevronRight className="h-5 w-5 text-[#cc3f27]" />
      </motion.button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <motion.span
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={[
              "h-2.5 w-2.5 rounded-full cursor-pointer transition-colors duration-200",
              i === index ? "bg-neutral-800" : "bg-neutral-300 hover:bg-neutral-400",
            ].join(" ")}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />


   <motion.section 
        className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/shivhero.png')" }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <motion.div 
          className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="font-medium text-left text-3xl md:text-5xl lg:text-[4rem] text-white leading-tight lg:leading-[5rem]">
            ABOUT US
          </h1>
        </motion.div>
      </motion.section>

<motion.section 
        className="bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
    <div className="flex lg:flex-row md:flex-col sm:flex-col flex-col items-center lg:gap-10 md:gap-6 sm:gap-4 gap-4">
      <motion.div 
        className="bg-[#d9d9d9] h-full lg:w-auto md:w-full sm:w-full w-full sm:m-0 m-4 overflow-hidden"
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02 }}
      >
        <img 
          src="/about-machine.png"
          alt="about us" 
          className="w-full lg:w-[736px] md:w-full sm:w-full lg:h-[600px] md:h-[400px] sm:h-[300px] h-[250px] object-cover transition-transform duration-300 hover:scale-105" 
        />
      </motion.div>
      <motion.div 
        className="lg:mt-5 md:mt-0 sm:mt-0 mt-0 col-span-1 lg:px-0 md:px-8 sm:px-6 px-4"
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className="text-[1.3rem] lg:text-[45px] md:text-[36px] sm:text-[28px] font-helvetica font-bold text-[#000000] lg:text-left md:text-center sm:text-center text-center"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          Shiv Heat-Tech (Bharat) Pvt Ltd
        </motion.h2>
        <motion.p 
          className="text-lg lg:text-[32px] md:text-[24px] sm:text-[20px] text-[18px] lg:leading-[2rem] md:leading-[1.8rem] sm:leading-[1.6rem] leading-[1.4rem] lg:max-w-2xl md:max-w-none sm:max-w-none max-w-none font-helvetica font-light tracking-wide text-[#000000] font-helvetica-neue lg:text-left md:text-center sm:text-center text-center"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          "Innovative Solutions in Vacuum Heat Treatment Technology"
        </motion.p>
        <motion.div 
          className="space-y-4 lg:leading-[2rem] md:leading-[1.8rem] sm:leading-[1.6rem] leading-[1.4rem] mt-4 lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] text-[#444444] font-helvetica"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="lg:max-w-2xl md:max-w-none sm:max-w-none max-w-none lg:text-left md:text-justify sm:text-justify text-justify">
            Nestled in the industrial hub of Vadodara, Gujarat, Shiv Heat-Tech (Bharat) Pvt Ltd stands as a
            trailblazer in the Vacuum Heat Treatment Industry. With an unwavering focus on quality and innovation,
            we adhere strictly to international standards and robust testing protocols, delivering services that
            redefine excellence.
          </p>
          <p className="lg:max-w-2xl md:max-w-none sm:max-w-none max-w-none lg:text-left md:text-justify sm:text-justify text-justify">
            Operated by a highly trained team, our infrastructure enables us to meet diverse customer needs with
            precision and efficiency. Vacuum Heat Treatment technology plays a pivotal role in our operations,
            ensuring the highest standards of quality and performance across all applications.
          </p>
        </motion.div>
        <motion.div 
          className="mt-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="font-medium text-[#000000] lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] lg:text-left md:text-center sm:text-center text-center">
            Our State-of-the-Art Infrastructure includes:
          </p>
          <div className="py-4 flex flex-wrap lg:flex-row md:flex-col sm:flex-col flex-col lg:gap-8 md:gap-4 sm:gap-3 gap-3 lg:max-w-2xl md:max-w-none sm:max-w-none max-w-none lg:items-center md:items-start sm:items-start items-start">
            {[
              "Energy-efficient, eco-friendly vacuum furnaces",
              "Advanced automation systems",
              "Imported high-performance equipment"
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="flex items-center md:items-start gap-3 lg:w-auto md:w-full sm:w-full w-full"
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
              >
                <motion.div 
                  className="w-[3px] lg:h-8 md:h-6 sm:h-6 h-6 bg-[#CC3F27] mt-1 flex-shrink-0"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                  viewport={{ once: true }}
                />
                <span className="text-[#444444] lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] font-light leading-tight">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
</motion.section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Our Mission */}
            <div className="text-center border border-[#DEDEDE] px-8 py-10 space-y-4">
              <div className="w-24 h-24 mb-6">
                <img src="/mission.png" alt="mission" className="w-full h-full" />
              </div>
              <h3 className="text-[2rem] font-normal text-left text-[#000000] font-helvetica-neue">Our Mission</h3>
              <p className="text-[#444444] text-[1rem] text-left leading-relaxed py-2">
                To be a global leader in vacuum heat treatment solutions by consistently delivering eco-friendly,
                energy-efficient, and innovative services. We strive to set the benchmark for excellence in vacuum heat
                treatment, offering advanced solutions that meet the highest international standards.
              </p>
            </div>

            {/* Our Vision */}
            <div className="text-center border border-[#DEDEDE] px-8 py-10 space-y-4">
              <div className="w-24 h-24 mb-6">
               <img src="/vision.png" alt="vision" className="w-full h-full" />
              </div>
              <h3 className="text-[2rem] font-normal text-left text-[#000000] font-helvetica-neue">Our Vision</h3>
              <p className="text-[#444444] text-[1rem] font-helvetica  text-left  py-2">
                To achieve customer satisfaction through state-of-the-art technology, world-class quality and unmatched service delivery standards. We listen to our clients’ needs and tailor our services to provide optimal results, ensuring satisfaction and long-term partnerships.

              </p>
            </div>

            {/* Our Impact */}
            <div className="text-center border border-[#DEDEDE] px-8 py-10 space-y-4">
              <div className="w-24 h-24 mb-6">
                <img src="/impact.png" alt="impact" className="w-full h-full" />
              </div>
              <h3 className="text-[2rem] font-normal text-left text-[#000000] font-helvetica-neue">Our Impact</h3>
              <p className="text-[#444444] text-[1rem] text-left font-helvetica  py-2">
                Our innovative services improve the performance and longevity of treated components, resulting in greater productivity and reduced downtime. As pioneers in the field, we contribute to the advancement of vacuum heat treatment technologies, setting new standards for the industry. 
              </p>
            </div>
          </div>
        </div>
      </section>

  
      <section className=" lg:py-20 md:py-16 sm:py-12 py-8 bg-[#f3f3f3]">
  <div className="container mx-auto  lg:px-4 md:px-6 sm:px-8 px-4">
    <div className="grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 grid-cols-1 lg:gap-0 md:gap-8 sm:gap-6 gap-4 lg:items-start md:items-center sm:items-center items-center">
      <div className="bg-[#d9d9d9] lg:h-[478px] lg:w-[478px] md:h-[400px] md:w-[400px] sm:h-[300px] sm:w-[300px] h-[250px] w-[250px] lg:mx-0 md:mx-auto sm:mx-auto mx-auto"></div>

      <div className=" lg:px-4 md:px-0 sm:px-0 px-0  lg:mt-10 md:mt-0 sm:mt-0 mt-0 lg:text-left md:text-center sm:text-center text-center">
        <h3 className=" lg:text-[2rem] md:text-[1.75rem] sm:text-[1.5rem] text-[1.25rem] font-bold text-[#000000] font-helvetica-neue">
          Jay Prakash Mishra
        </h3>
        <p className=" lg:text-2xl md:text-xl sm:text-lg text-base mt-1 text-[#000000] font-medium">
          Company Director
        </p>

        <p className="text-[#444444] lg:text-2xl md:text-xl sm:text-lg text-base font-light lg:mt-6 md:mt-4 sm:mt-4 mt-3 lg:leading-snug md:leading-relaxed sm:leading-relaxed leading-relaxed lg:max-w-none md:max-w-2xl sm:max-w-lg max-w-sm lg:mx-0 md:mx-auto sm:mx-auto mx-auto">
          Under the visionary leadership of Mr. Jay Prakash Mishra, our Director, the company has harnessed
          state-of-the-art technologies and imported equipment to offer unparalleled solutions. With decades of
          expertise and a passion for innovation, he has pioneered the integration of cutting edge Vacuum Heat
          Treatment technology into the company's core operations.
        </p>
      </div>
    </div>
  </div>
</section>

       <section className="py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center text-[#000000]">
          Our Infrastructure
        </h2>
        <div className="mt-8 px-4">
          <InfrastructureCarousel />
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="py-16 md:py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 md:px-6">
    {/* heading */}
    <h2 className="text-2xl md:text-3xl lg:text-[2.815rem] font-bold tracking-tight text-center text-[#000000]">
      Why Choose Us ?
    </h2>

    {/* sub copy */}
    <p className="mt-2 text-sm md:text-base leading-6 md:leading-7 font-normal text-center text-[#444444]">
      With Vacuum Heat Treatment technology at the heart of our services, we ensure:
    </p>

    {/* chips with separators */}
    <div className="mt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm md:text-[1rem] text-[#444444]">
      <span className="inline-flex items-center gap-2 text-center sm:text-left">
        Energy-efficient, eco-friendly vacuum furnaces
      </span>

      <span className="inline-flex items-center gap-3 sm:gap-6 text-center sm:text-left">
        <span className="h-4 w-[3px] bg-[#CC3F27]" />
        Advanced automation systems
      </span>

      <span className="inline-flex items-center gap-3 sm:gap-6 text-center sm:text-left">
        <span className="h-4 w-[3px] bg-[#CC3F27]" />
        Imported high-performance equipment
      </span>
    </div>

    {/* icon row */}
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
      <div className="text-center">
        <img
          src="/expertise.png"
          alt="award"
            className="mx-auto my-4 w-20 h-20 md:w-28 md:h-28 lg:w-[138px] lg:h-[138px]"
        />
        <p className="mt-4 text-base md:text-lg lg:text-[1.25rem] font-normal text-[#000000]">
          Expertise backed by years of industry experience
        </p>
      </div>

      <div className="text-center">
        <img
          src="/eco-friend.png"
          alt="leaf"
          className="mx-auto my-4 w-20 h-20 md:w-28 md:h-28 lg:w-[138px] lg:h-[138px]"
        />
        <p className="mt-4 text-base md:text-lg lg:text-[1.25rem] px-2 md:px-4 font-normal text-[#000000]">
          Eco-friendly operations
        </p>
      </div>

      <div className="text-center">
        <img
          src="/pricing.png"
          alt="hand coins"
          className="mx-auto my-4 w-20 h-20 md:w-28 md:h-28 lg:w-[138px] lg:h-[138px]"
          />
        <p className="mt-4 text-base md:text-lg lg:text-[1.25rem] px-2 md:px-4 font-normal text-[#000000]">
          Competitive pricing
        </p>
      </div>

      <div className="text-center">
        <img
          src="/delivery.png"
          alt="timer"
          className="mx-auto my-4 w-20 h-20 md:w-28 md:h-28 lg:w-[138px] lg:h-[138px]"
        />
        <p className="mt-4 text-base md:text-lg lg:text-[1.25rem] px-2 md:px-4 font-normal text-[#000000]">
          Fastest delivery time
        </p>
      </div>

      <div className="text-center">
        <img
          src="/quality.png"
          alt="badge check"
          className="mx-auto my-4 w-20 h-20 md:w-28 md:h-28 lg:w-[138px] lg:h-[138px]"
        />
        <p className="mt-4 text-base md:text-lg lg:text-[1.25rem] px-2 md:px-4 font-normal text-[#000000]">
          Consistent Quality
        </p>
      </div>
    </div>
  </div>
</section>


      <Footer />
    </div>
  )
}
