"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  ChevronLeft,
  ChevronRight,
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

      {/* <section className="relative h-96 bg-gradient-to-r from-slate-900 to-blue-900 flex items-center justify-start px-20 ">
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
          <div className="flex items-center gap-10">
             <div className="bg-[#d9d9d9]  h-full ">
              <img src="/about-machine.png" alt="about us" className="w-[736px] h-[600px] object-cover " />
             </div>


            <div className=" mt-5 col-span-1   ">
              <h2 className="text-[45px] font-helvetica  font-bold text-[#000000]">Shiv Heat-Tech (Bharat) Pvt Ltd</h2>
              <p className="text-[32px] leading-[2rem] max-w-2xl font-helvetica font-light tracking-wide  text-[#000000] font-helvetica-neue">
                "Innovative Solutions in Vacuum Heat Treatment Technology"
              </p>

              <div className="space-y-4   leading-[2rem] mt-4 text-[1rem] text-[#444444] font-helvetica">
                <p className=" max-w-2xl">
                  Nestled in the industrial hub of Vadodara, Gujarat, Shiv Heat-Tech (Bharat) Pvt Ltd stands as a
                  trailblazer in the Vacuum Heat Treatment Industry. With an unwavering focus on quality and innovation,
                  we adhere strictly to international standards and robust testing protocols, delivering services that
                  redefine excellence.
                </p>

                <p className=" max-w-2xl ">
                  Operated by a highly trained team, our infrastructure enables us to meet diverse customer needs with
                  precision and efficiency. Vacuum Heat Treatment technology plays a pivotal role in our operations,
                  ensuring the highest standards of quality and performance across all applications.
                </p>
              </div>

              <div className="mt-4">
                <p className="font-medium text-[#000000] text-[1rem]">Our State-of-the-Art Infrastructure includes:</p>
                <div className=" py-4 flex gap-8 max-w-2xl items-center ">
                  <div className="flex items-start gap-3">
                    <div className="w-[3px] h-8 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
                    <span className="text-[#444444] text-[1rem] font-light  leading-tight ">Energy-efficient, eco-friendly vacuum furnaces</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-[3px] h-8 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
                    <span className="text-[#444444] text-[1rem] font-light leading-tight ">Advanced automation systems</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-[3px] h-8 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
                    <span className="text-[#444444] text-[1rem] font-light  leading-tight ">Imported high-performance equipment</span>
                  </div>
                </div>
              </div>
            </div>

           
          </div>
        </div>
      </section> */}

      {/* <section className="relative md:h-96 sm:h-80 h-72 bg-gradient-to-r from-slate-900 to-blue-900 flex items-center justify-start md:px-20 sm:px-8 px-4"> 
  <div
    className="absolute inset-0 bg-cover bg-center opacity-30"
    style={{
      backgroundImage: "url('/images/shivhero.png')",
    }}
  />
  <div className="relative z-10">
    <h1 className="md:text-6xl sm:text-4xl text-3xl font-normal text-left md:leading-[4.5rem] sm:leading-[3rem] leading-[2.5rem] tracking-tight font-helvetica-neue text-white">ABOUT US</h1>
  </div>
</section> */}

   <section className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/shivhero.png')" }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8">
          <h1 className="font-medium text-left text-3xl md:text-5xl lg:text-[4rem] text-white leading-tight lg:leading-[5rem]">
            ABOUT US
          </h1>
        </div>
      </section>

<section className="bg-white">
  {/* <div className=""> */}
    <div className="flex lg:flex-row md:flex-col sm:flex-col flex-col items-center lg:gap-10 md:gap-6 sm:gap-4 xs:gap-4">
      <div className="bg-[#d9d9d9] h-full lg:w-auto md:w-full sm:w-full xs:w-full">
        <img 
          src="/about-machinge.png" 
          alt="about us" 
          className="w-[736px] lg:w-[736px] md:w-full sm:w-full xs:w-full h-[600px] lg:h-[600px] md:h-[400px] sm:h-[300px] xs:h-[250px] object-cover" 
        />
      </div>
      <div className="mt-5 lg:mt-5 md:mt-0 sm:mt-0 xs:mt-0 col-span-1 lg:px-0 md:px-8 sm:px-6 xs:px-4">
        <h2 className="text-[1.3rem] lg:text-[45px] md:text-[36px] sm:text-[28px] xs:text-[24px] font-helvetica font-bold text-[#000000] lg:text-left md:text-center sm:text-center xs:text-center">
          Shiv Heat-Tech (Bharat) Pvt Ltd
        </h2>
        <p className="text-lg lg:text-[32px] md:text-[24px] sm:text-[20px] xs:text-[18px] leading-[2rem] lg:leading-[2rem] md:leading-[1.8rem] sm:leading-[1.6rem] xs:leading-[1.4rem] max-w-2xl lg:max-w-2xl md:max-w-none sm:max-w-none xs:max-w-none font-helvetica font-light tracking-wide text-[#000000] font-helvetica-neue lg:text-left md:text-center sm:text-center xs:text-center">
          "Innovative Solutions in Vacuum Heat Treatment Technology"
        </p>
        <div className="space-y-4 leading-[2rem] lg:leading-[2rem] md:leading-[1.8rem] sm:leading-[1.6rem] xs:leading-[1.4rem] mt-4  lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] text-[#444444] font-helvetica">
          <p className=" lg:max-w-2xl md:max-w-none sm:max-w-none max-w-none lg:text-left md:text-justify sm:text-justify xs:text-justify">
            Nestled in the industrial hub of Vadodara, Gujarat, Shiv Heat-Tech (Bharat) Pvt Ltd stands as a
            trailblazer in the Vacuum Heat Treatment Industry. With an unwavering focus on quality and innovation,
            we adhere strictly to international standards and robust testing protocols, delivering services that
            redefine excellence.
          </p>
          <p className=" lg:max-w-2xl md:max-w-none sm:max-w-none max-w-none lg:text-left md:text-justify sm:text-justify xs:text-justify">
            Operated by a highly trained team, our infrastructure enables us to meet diverse customer needs with
            precision and efficiency. Vacuum Heat Treatment technology plays a pivotal role in our operations,
            ensuring the highest standards of quality and performance across all applications.
          </p>
        </div>
        <div className="mt-4">
          <p className="font-medium text-[#000000] text-[1rem] lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] xs:text-[0.85rem] lg:text-left md:text-center sm:text-center text-center">
            Our State-of-the-Art Infrastructure includes:
          </p>
          <div className="py-4 flex flex-wrap lg:flex-row md:flex-col sm:flex-col xs:flex-col lg:gap-8 md:gap-4 sm:gap-3 gap-3 max-w-2xl lg:max-w-2xl md:max-w-none sm:max-w-none xs:max-w-none  lg:items-center md:items-start sm:items-start items-start">
            <div className="flex items-center md:items-start gap-3 lg:w-auto md:w-full sm:w-full w-full">
              <div className="w-[3px]  lg:h-8 md:h-6 sm:h-6 h-6 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
              <span className="text-[#444444] lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] font-light leading-tight">
                Energy-efficient, eco-friendly vacuum furnaces
              </span>
            </div>
            <div className="flex items-center md:items-start gap-3 lg:w-auto md:w-full sm:w-full xs:w-full">
              <div className="w-[3px] lg:h-8 md:h-6 sm:h-6 h-6 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
              <span className="text-[#444444] lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] font-light leading-tight">
                Advanced automation systems
              </span>
            </div>
            <div className="flex items-center md:items-start gap-3 lg:w-auto md:w-full sm:w-full xs:w-full">
              <div className="w-[3px] h-8 lg:h-8 md:h-6 sm:h-6 xs:h-6 bg-[#CC3F27] mt-1 flex-shrink-0"></div>
              <span className="text-[#444444] lg:text-[1rem] md:text-[0.95rem] sm:text-[0.9rem] text-[0.85rem] font-light leading-tight">
                Imported high-performance equipment
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  {/* </div> */}
</section>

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

      {/* <section className="py-20 bg-[#f3f3f3]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2   items-start">
            <div className="bg-[#d9d9d9]  h-[478px] w-[478px]"></div>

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
      </section> */}
      <section className=" lg:py-20 md:py-16 sm:py-12 py-8 bg-[#f3f3f3]">
  <div className="container mx-auto  lg:px-4 md:px-6 sm:px-8 px-4">
    <div className="grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 grid-cols-1 lg:gap-0 md:gap-8 sm:gap-6 gap-4 items-start lg:items-start md:items-center sm:items-center xs:items-center">
      <div className="bg-[#d9d9d9] lg:h-[478px] lg:w-[478px] md:h-[400px] md:w-[400px] sm:h-[300px] sm:w-[300px] h-[250px] w-[250px] lg:mx-0 md:mx-auto sm:mx-auto mx-auto"></div>

      <div className=" lg:px-4 md:px-0 sm:px-0 px-0 mt-10 lg:mt-10 md:mt-0 sm:mt-0 xs:mt-0 lg:text-left md:text-center sm:text-center xs:text-center">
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
