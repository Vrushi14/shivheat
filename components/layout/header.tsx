// import { Button } from "@/components/ui/button"
// import { Phone, Mail, MapPin, ChevronRight } from "lucide-react"

// export function Header() {
//   return (
//     <header className="bg-white border-b">
//       <div className="container mx-auto px-4">
//         {/* Top contact bar */}
//         <div className="flex flex-wrap items-center justify-between py-2 text-sm text-gray-600 border-b">
//           <div className="flex items-center gap-6">
//             <div className="flex items-center gap-2">
//               <Phone className="w-4 h-4 text-red-600" />
//               <span>Call Us : +91 81308 71878</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Mail className="w-4 h-4 text-red-600" />
//               <span>Mail : sales@shivheattech.com</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <MapPin className="w-4 h-4 text-red-600" />
//               <span>Address : Plot No.70, Shed GDC, Manjusar, Vadodara - 391775</span>
//             </div>
//           </div>
//         </div>

//         {/* Main navigation */}
//         <div className="flex items-center justify-between py-4">
//           <div className="flex items-center">
//             <div className="text-2xl font-bold text-red-600">SHIV</div>
//             <div className="ml-2 text-sm text-gray-600">HEAT TECH</div>
//           </div>

//           <nav className="hidden md:flex items-center space-x-8">
//             <a href="#" className="text-red-600 font-medium">
//               HOME
//             </a>
//             <a href="#" className="text-gray-700 hover:text-red-600">
//               ABOUT US
//             </a>
//             <a href="#" className="text-gray-700 hover:text-red-600">
//               SERVICES
//             </a>
//             <a href="#" className="text-gray-700 hover:text-red-600">
//               PRODUCT
//             </a>
//             <a href="#" className="text-gray-700 hover:text-red-600">
//               STEEL GRADES
//             </a>
//             <a href="#" className="text-gray-700 hover:text-red-600">
//               CONTACT US
//             </a>
//           </nav>

//           <Button className="bg-red-600 hover:bg-red-700 text-white px-6">
//             REQUEST A QUOTE
//             <ChevronRight className="w-4 h-4 ml-2" />
//           </Button>
//         </div>
//       </div>
//     </header>
//   )
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Header() {
  return (
    <header className="border-b items-center  border-[#c2c2c2] ">
      {/* Top Bar */}
      <div className="flex items-center  ">
        {/* Logo */}
        <div className="flex items-center border-r border-[#c2c2c2] px-10 ml-14 py-2">
          <Image
            src="/logo-header.png" // replace with your logo
            alt="Shiv Heat Tech"
            width={160}
            height={70}
            className="object-contain"
          />
        </div>

        {/* <div className=" bg-red-500 h-[100%] w-2"></div> */}

        {/* Contact Info */}
        <div className="flex flex-1 justify-end gap-10 px-20 py-4 text-sm text-[#000000]">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#c0392b]" />
            <span>Call Us : +91 81530 71978</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#c0392b]" />
            <span>Mail : sales@shivhealthtech.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#c0392b]" />
            <span>
              Address : Plot No70, Savli GIDC, Manjusar, Vadodara - 391775
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex   justify-between border-t border-[#c2c2c2]">
        {/* Nav Links */}
        <nav className="flex flex-1 ml-24  gap-12 text-[1rem]  font-medium text-black uppercase">
          <Link
            href="/"
            className="py-4 border-t-4 border-[#cc3f27] text-[#cc3f27] hover:text-[#c0392b]"
          >
            Home
          </Link>
          <Link href="/about" className="py-4 hover:text-[#c0392b]">
            About Us
          </Link>
          <Link href="/services" className="py-4 hover:text-[#c0392b]">
            Services
          </Link>
          <Link href="/products" className="py-4 hover:text-[#c0392b]">
            Product
          </Link>
          <Link href="/steel-grades" className="py-4 hover:text-[#c0392b]">
            Steel Grades
          </Link>
          <Link href="/contact" className="py-4 hover:text-[#c0392b]">
            Contact Us
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="px-6 md:mr-14 h-full ">
          <Link
            href="/quote"
            className="bg-[#c0392b] text-white text-[1rem] font-bold px-8 py-5 uppercase tracking-wide flex items-center gap-1 hover:bg-[#a93226]"
          >
            Request a Quote ↗
          </Link>
        </div>
      </div>
    </header>
  );
}
