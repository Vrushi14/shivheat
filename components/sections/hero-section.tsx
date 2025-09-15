import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      className="relative h-[600px] bg-cover bg-center"
      style={{ backgroundImage: "url(/images/shivhero.png)" }}
    >
      <div className="absolute inset-0 "></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        <div className="text-center text-white">
          <h1 className="text-6xl font-normal text-left leading-[4.5rem] tracking-tight  font-helvetica-neue">
            PRECISION HEAT,
            <br />
            METAL EXCELLENCE
            <br />
            BEST PERFORMANCE
          </h1>

          <p className="text-[1.5rem] text-left font-light  text-gray-200 mb-6 leading-relaxed font-helvetica-neue">
            Delivering advanced heat treatment solutions engineered
            <br />
            for strength, consistency, and reliability.
          </p>
          <div className="flex gap-7">
            <button className="bg-[#CC3F27] flex justify-between items-center gap-4 font-bold rounded-[0rem] text-white px-6 py-2 font-helvetica-neue text-[0.875rem]">
              Explore Our Services
              <span>
                <ChevronRight className="w-4 h-4" />
              </span>
              
            </button>
            <Button
              className=" bg-white font-bold rounded-[0rem] text-[#CC3F27] px-10 py-6 font-helvetica-neue text-[0.875rem]"
            >
              Get In Touch
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
