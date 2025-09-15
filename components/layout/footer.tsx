"use client";

import { Facebook } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0E181E] text-white">
      <div className="container mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-[#C2C2C2]   ">
        {/* Left Section */}
        <div className="space-y-6 col-span-2  ">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/logo-footer.png" // replace with actual logo path
              alt="Shiv Heat Tech"
              width={170}
              height={80}
              className="object-cover"
            />
            
          </div>

          {/* Description */}
          <p className="text-normal text-[1rem] md:max-w-md leading-7">
            Shiv Heat tech Bharat Pvt Ltd is a leading provider of precision heat
            treatment services, serving industries like automotive, aerospace,
            railways, and heavy engineering. With advanced technology and a
            commitment to quality, we deliver metallurgical excellence at every
            stage.
          </p>

          {/* Social Media Icons */}
          <div className="flex items-center gap-2  text-white">
            <Link href="#">
              <img src="/facebook.png" alt="Facebook" className="w-10 h-10 object-cover  " />
          
            </Link>
            <Link href="#">
              <img src="/instagram.png" alt="Instagram" className="w-10 h-10 object-cover " />
            </Link>
            <Link href="#">
              <img src="/whatsapp.png" alt="Whatsapp" className="w-10 h-10 object-cover" />
            </Link>
            <Link href="#">
              <img src="/youtube.png" alt="Youtube" className="w-10 h-10 object-cover" />
            </Link>
            {/* Certifications */}
          <div className="flex gap-4 ml-8 items-center">
            <Image
              src="/eco-friendly.png"
              alt="ISO Certification"
              width={50}
              height={50}
            />
            <Image
              src="/made-in-india.png"
              alt="Government Logo"
              width={80}
              height={50}
            />
            <Image
              src="/msme.png"
              alt="MSME"
              width={100}
              height={50}
            />
          </div>
          </div>

          
        </div>

        {/* Middle Section */}
        <div className=" mt-20  ">
          <h3 className="text-white font-bold text-[1rem] mb-8">CONTACT INFORMATION</h3>
          <p className="text-[1rem] font-normal leading-relaxed">
            Plot No70, Savli GIDC, Manjusar, <br />
            Vadodara - 391775
          </p>
          <p className="mt-3 text-[1rem] font-normal leading-relaxed">+91 81530 71978 // +91 81530 71978</p>
          <p className="mt-3 text-[1rem] font-normal leading-relaxed">sales@shivhealthtech.com</p>
        </div>

        {/* <div className="bg-red-500 h-full w-2"></div> */}

        {/* Right Section */}
        <div className=" mt-20">
          <h3 className="text-white font-bold text-[1rem] mb-8">QUICK LINKS</h3>
          <ul className="space-y-2 text-[1rem] font-normal leading-relaxed ">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/product" className="hover:text-white">Product</Link></li>
            <li><Link href="/steel-grades" className="hover:text-white">Steel Grades</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto leading-7 px-6 lg:px-12 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-[#ffffff]">
        <p>
          Copyright © 2025 Shiv Heat tech Bharat Pvt Ltd. All Rights Reserved
        </p>
        <p className="mt-2 md:mt-0">Design and Developed by Agnes Creative</p>
      </div>
    </footer>
  );
}
