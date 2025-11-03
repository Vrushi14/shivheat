// import { ChevronRight } from "lucide-react";

// export function HeroSection() {
//   return (
//     <section
//       className="relative h-[600px] bg-cover bg-center"
//       style={{ backgroundImage: "url(/images/shivhero.png)" }}
//     >
//       <div className="absolute inset-0 "></div>
//       <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
//         <div className="text-center text-white">
//           <h1 className="text-[4rem] font-helvetica font-medium text-left leading-[4.5rem]  ">
//             PRECISION HEAT,
//             <br />
//             METAL EXCELLENCE
//             <br />
//             BEST PERFORMANCE
//           </h1>

//           <p className="text-[1.5rem] text-left font-helvetica font-stretch-normal  text-[#ffffff] mb-6">
//             Delivering advanced heat treatment solutions engineered
//             <br />
//             for strength, consistency, and reliability.
//           </p>
//           <div className="flex gap-7">
//             <button className="bg-[#CC3F27] flex justify-between items-center gap-4 font-bold rounded-[0rem] text-white px-6 py-4 font-helvetica-neue text-[0.875rem]">
//               Explore Our Services
//               <span>
//                 <ChevronRight className="w-4 h-4" />
//               </span>

//             </button>
//             <button
//               className=" bg-white flex justify-between text-center items-center gap-4 font-bold rounded-[0rem] text-[#cc3f27] px-4 py-4 font-helvetica-neue text-[0.875rem] "
//             >
//               Get In Touch
//               <ChevronRight className="w-4 h-4 " />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  return (
    <motion.section
      className="relative h-[600px] bg-cover bg-center z-10"
      style={{ backgroundImage: "url(/images/shivhero.png)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        <motion.div
          className="text-white"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.h1
            className="font-helvetica font-medium leading-tight 
                        md:text-left text-center
                       text-3xl sm:text-4xl md:text-5xl lg:text-[4rem] 
                       md:leading-[3.5rem] lg:leading-[4.5rem]"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              PRECISION HEAT,
            </motion.span>
            <br className="hidden sm:block" />
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              METAL EXCELLENCE
            </motion.span>
            <br className="hidden sm:block" />
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              BEST PERFORMANCE
            </motion.span>
          </motion.h1>

          <motion.p
            className="mt-4 text-[#ffffff] font-helvetica font-stretch-normal
                       text-base sm:text-lg md:text-xl lg:text-[1.5rem]
                       text-center md:text-left"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            Delivering advanced heat treatment solutions engineered
            <br className="hidden md:block" />
            for strength, consistency, and reliability.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-col sm:flex-row gap-4 sm:gap-7
                       justify-center md:justify-start"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <Link href="/services/annealing">
              <motion.button
                className="bg-[#CC3F27] flex justify-center items-center gap-4 font-bold rounded-[0rem] text-white px-6 py-4 font-helvetica-neue text-sm sm:text-[0.875rem] cursor-pointer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                Explore Our Services
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                className="bg-white flex justify-center items-center gap-4 font-bold rounded-[0rem] text-[#cc3f27] px-6 py-4 font-helvetica-neue text-sm sm:text-[0.875rem] cursor-pointer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                Get In Touch
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
