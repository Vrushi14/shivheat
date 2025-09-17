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

import { ArrowUpRight, ChevronRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      className="relative h-[600px] bg-cover bg-center"
      style={{ backgroundImage: "url(/images/shivhero.png)" }}
    >
      <div className="absolute inset-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        <div className="text-white ">
          <h1
            className="font-helvetica font-medium leading-tight 
                        md:text-left text-center
                       text-3xl sm:text-4xl md:text-5xl lg:text-[4rem] 
                       md:leading-[3.5rem] lg:leading-[4.5rem]"
          >
            PRECISION HEAT,
            <br className="hidden sm:block" />
            METAL EXCELLENCE
            <br className="hidden sm:block" />
            BEST PERFORMANCE
          </h1>

          <p
            className="mt-4 text-[#ffffff] font-helvetica font-stretch-normal
                       text-base sm:text-lg md:text-xl lg:text-[1.5rem]
                       text-center md:text-left"
          >
            Delivering advanced heat treatment solutions engineered
            <br className="hidden md:block" />
            for strength, consistency, and reliability.
          </p>

          <div
            className="mt-6 flex flex-col sm:flex-row gap-4 sm:gap-7
                       justify-center md:justify-start"
          >
            <button className="bg-[#CC3F27] flex justify-center items-center gap-4 font-bold rounded-[0rem] text-white px-6 py-4 font-helvetica-neue text-sm sm:text-[0.875rem]">
              Explore Our Services
              <span>
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </button>
            <button className="bg-white flex justify-center items-center gap-4 font-bold rounded-[0rem] text-[#cc3f27] px-6 py-4 font-helvetica-neue text-sm sm:text-[0.875rem]">
              Get In Touch
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
