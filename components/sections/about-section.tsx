import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function AboutSection() {
  return (
    <section className="py-20">
      <div className="container lg:max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10  ">
          <div className="bg-[#f5f5f5] border border-[#d9d9d9] " >
            <Image
              src="/about-machine.png"
              alt="Heat treatment equipment"
              width={552}
              height={552}
              className=""
            />
          </div>
          <div>
            
            <div className="text-sm border-l-[#cc3f27] border-y-0 border-r-0 px-2 border-[0.3rem] text-black font-bold mb-2">ABOUT SHIV HEAT TECH BHARAT PVT LTD</div>
            <h2 className="text-5xl font-bold mb-6 tracking-normal leading-[3.5rem] text-gray-900">
              Engineering Excellence
              <br />
              in Heat Treatment
            </h2>
            <p className="text-[#444444] text-sm  mb-6  leading-relaxed">
              With over two decades of excellence, Shiv Heat tech Bharat Pvt Ltd is a trusted name in the field of
              metallurgical and heat treatment. Based in Gujarat, we specialize in providing premium quality Vacuum Heat
              Treatment, process and services across industries – from automotive and aerospace to defence and heavy
              engineering.
            </p>

            <div className="mb-8">
              <h3 className="font-bold text-gray-900 mb-4">WHY CHOOSE US?</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
                  State-of-the-art facilities
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
                  ISO certified processes
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
                  Skilled technical team
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3"></div>
                  Quick turnaround and reliable delivery
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2.5 h-2.5 text-[1rem] bg-[#007E40] rounded-full mr-3  "></div>
                  Tailored solutions for diverse steel grades and components
                </li>
              </ul>
            </div>

            <button>
        <Link 
          href="/about"
          className="border-[#666666] border px-5 py-3 text-black flex hover:bg-gray-100 bg-[#F5F5F5] font-medium text-sm"
        >
          READ MORE ABOUT US
          <ChevronRight className="w-4 h-4 ml-2" />
        </Link>
      </button>
          </div>
        </div>
      </div>
    </section>
  )
}
