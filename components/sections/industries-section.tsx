"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const industries = [
  {
    name: "AEROSPACE",
    title: "Strength That Soars Beyond Limits",
    image: "/aerospace.svg",
    alt: "Automotive components",
    description:
      "Aerospace components operate under extreme stress and temperature. Our controlled vacuum heat treatments and stress-relieving processes deliver consistent mechanical stability and fatigue strength for turbine blades, shafts, and high-performance alloys.",
    question: "What aerospace parts undergo heat treatment?",
    answer:
      "We process fasteners, turbine blades, and structural components to ensure strength, precision, and reliability at high altitudes.",
  },
  {
    name: "ELECTRONICS",
    title: "Precision Metallurgy for High-Tech Applications",
    image: "/defense.svg",
    alt: "Aerospace industry",
    description:
      "Every microcomponent in the electronics industry depends on metallurgical accuracy. Controlled vacuum annealing enhances conductivity and prevents contamination, ensuring stable performance for connectors, sensors, and precision housings.",
    question: "Which electronic parts require heat treatment?",
    answer:
      "Connectors, metallic housings, and sensor components are treated to maintain dimensional stability and improve thermal performance.",
  },
  {
    name: "DEFENSE",
    title: "Reliability Forged for Critical Missions",
    image: "/fjet.jpg",
    alt: "Heavy engineering components",
    description:
      "In defense manufacturing, strength and consistency save lives. Our vacuum hardening and tempering techniques fortify mechanical assemblies and weapon components against fatigue, ensuring dependable operation in high-stress conditions.",
    question: "What defense parts can be heat treated?",
    answer:
      "Weapon components, armour fittings, and mechanical linkages are treated to achieve military-grade strength and endurance.",
  },
  {
    name: "AGRICULTURE",
    title: "Endurance That Works the Land",
    image: "/agriculture.svg",
    alt: "Railway industry",
    description:
      "Farm machinery operates under relentless wear. Through heat treatment, blades, shafts, and gear components gain the toughness and fatigue resistance needed for reliable field performance—season after season.",
    question: "Which agricultural components are treated?",
    answer:
      "Ploughshares, blades, and transmission parts benefit from heat treatment that extends service life and improves strength.",
  },
  {
    name: "AUTOMOTIVE",
    title: "Performance That Drives Industry Forward",
    image: "/automative.svg",
    alt: "Oil and gas industry",
    description:
      "Automotive engineering relies on parts that endure friction, load, and time. Precision heat treatment improves wear resistance and fatigue life for gears, shafts, axles, and fasteners—ensuring consistent quality trusted by OEMs and tier-one suppliers across India.",
    question: "Which automotive parts are heat treated?",
    answer:
      "Camshafts, Sheet Metal, Cutting, Pressing, Tooling, Stamping, Forging and Extrusion tools etc are processed for optimal hardness and long-term reliability.",
  },
  {
    name: "NUCLEAR AND SPACE",
    title: "Strength & Stability for Nuclear and Space Tools",
    image: "/nuclear-and-space.svg",
    alt: "Oil and gas industry",
    description:
      "Our heat treatment processes improve the hardness, toughness, and wear resistance of precision tools and dies. Ideal for cutting tools, forging dies, stamping molds, and extrusion tools across all steel grades. Processes include vacuum hardening, tempering, and cryogenic stabilization.",
    question: "Why is heat treatment important for tooling?",
    answer:
      "It helps maintain edge sharpness, prevents cracking under stress, and ensures dimensional stability in repeated use.",
  },
  {
    name: "CONSUMER GOODS",
    title: "Durability Crafted for Everyday Reliability",
    image: "/consumer-goods.svg",
    alt: "Consumer goods",
    description:
      "From hand tools to appliance components, precision vacuum heat treatment enhances wear resistance, strength, and surface finish—helping consumer products last longer and perform better. Our expertise ensures consistent results for high-volume production and specialty parts alike.",
    question: "Which consumer goods components benefit from heat treatment?",
    answer:
      "Blades, fasteners, and appliance fittings attain superior hardness, edge retention, and corrosion resistance through our vacuum processes.",
  },
  {
    name: "MEDICAL",
    title: "Purity and Precision in Every Component",
    image: "/medical.svg",
    alt: "Medical industry",
    description:
      "Medical devices demand a flawless finish and biocompatible strength. Our contamination-free vacuum systems ensure surgical instruments and implants meet exacting standards for cleanliness, hardness, and dimensional accuracy—critical in life-saving applications.",
    question: "What medical components can be treated?",
    answer:
      "Surgical tools, orthopedic implants, and precision stainless components are heat treated for durability, strength, and corrosion resistance.",
  },
];

export function IndustriesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      // Calculate the width of one card plus gap
      const cardWidth = scrollContainerRef.current.querySelector('.industry-card')?.clientWidth || 400;
      const gap = 24; // 6 * 4px (gap-6)
      const scrollAmount = (cardWidth + gap) * 3; // Scroll 3 cards at a time
      
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.section
      className="py-16 sm:py-20 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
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
            Shiv Heat Tech Bharat Pvt. Ltd. provides solutions to leading
            manufacturers across sectors such as:
          </p>
        </div>

        {/* Cards with Navigation */}
        <div className="relative">
          {/* Left Button */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white border border-gray-300 rounded-full p-2 sm:p-3 shadow-lg transition-all duration-200 hover:scale-110 cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-[#cc3f27]" />
          </button>

          {/* Right Button */}
          <button
            onClick={() => scroll("right")}
            className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white border border-gray-300 rounded-full p-2 sm:p-3 shadow-lg transition-all duration-200 hover:scale-110 cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#cc3f27]" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto pb-4 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] px-8 sm:px-12"
          >
            <div className="flex gap-6">
              {industries.map((industry, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="industry-card flex-shrink-0 w-[280px] sm:w-[340px] lg:w-[380px]"
                >
                  <Card className="border py-2 rounded-none border-gray-200 hover:shadow-lg transition-shadow duration-300 h-full">
                    <CardContent className="px-0 h-full flex flex-col">
                      <h3 className="px-4 sm:px-6 font-bold text-[#000000] text-sm sm:text-base lg:text-[1rem] whitespace-pre-line border-l-[3px] border-[#cc3f27]">
                        {industry.name}
                      </h3>

                      <div className="my-2 sm:my-3 px-4 sm:px-6">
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

                      <div className="flex flex-col gap-2 flex-grow">
                        <div className="min-h-0 lg:min-h-[160px]">
                          {industry.title && (
                            <p className="text-[#000000] mt-4 px-4 sm:px-6 py-2 text-sm font-bold sm:text-md">
                              {industry.title}
                            </p>
                          )}
                          <p className="text-[#444444] px-4 sm:px-6 py-2 text-sm sm:text-base mb-4">
                            {industry.description}
                          </p>
                        </div>
                        <div>
                          <p className="font-bold text-base sm:text-lg px-4 sm:px-6 text-[#000000]">
                            {industry.question}
                          </p>
                          <p className="text-[#444444] px-4 sm:px-6 pb-4 text-sm sm:text-base">
                            {industry.answer}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}