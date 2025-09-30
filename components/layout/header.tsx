"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const linkClasses = (href: string) =>
    pathname === href
      ? "lg:py-3 py-2 border-t-4 border-[#cc3f27] text-[#cc3f27] hover:text-[#c0392b] block"
      : "lg:py-4 py-2 hover:text-[#c0392b] block";

  const services = [
    { name: "Annealing", href: "/services/annealing" },
    { name: "Stress Relieving", href: "/services/stress-relieving" },
    { name: "Vacuum Hardening", href: "/services/vacuum-hardening" },
    { name: "Vacuum Tempering", href: "/services/vacuum-tempering" }
  ];

  return (
    <motion.header 
      className="border-b border-[#c2c2c2] relative z-30"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Top Bar */}
      <div className="flex  lg:flex-row items-center justify-between mx-auto px-4 lg:px-12">
        {/* Logo */}
        <motion.div 
          className="flex items-center border-r lg:border-r border-[#c2c2c2] px-6 lg:px-10 py-4"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <Image 
            src="/logo-header.png" 
            alt="Shiv Heat Tech" 
            width={183}
            height={79}
            className="md:w-[183px] md:h-[79px] w-[120px] h-[55px] object-contain"
            priority
          />
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          className="hidden md:flex flex-1 justify-end gap-8 lg:gap-14 px-6 lg:px-20 py-4 text-sm lg:text-[0.9375rem] text-[#000000]"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div 
            className="flex items-center gap-2 lg:gap-4"
            whileHover={{ scale: 1.05, color: "#cc3f27" }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src="/Calling.png"
              alt="call"
              width={20}
              height={20}
              className="w-5 h-5 text-[#cc3f27] object-cover"
            />
            <span>+91 81530 71978</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2 lg:gap-4"
            whileHover={{ scale: 1.05, color: "#cc3f27" }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src="/Message.png"
              alt="email"
              width={20}
              height={20}
              className="w-5 h-5 text-[#cc3f27] object-cover"
            />
            <span>sales@shivhealthtech.com</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2 lg:gap-4"
            whileHover={{ scale: 1.05, color: "#cc3f27" }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src="/Location.png"
              alt="map"
              width={20}
              height={20}
              className="w-5 h-5 text-[#cc3f27] object-cover"
            />
            <span>Plot No70, Savli GIDC, Vadodara</span>
          </motion.div>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <motion.button
          className="md:hidden ml-auto p-3"
          onClick={() => setMobileOpen(!mobileOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ rotate: mobileOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </motion.div>
        </motion.button>
      </div>

      {/* Bottom Nav */}
      <motion.div 
        className="hidden md:flex justify-between border-t border-[#c2c2c2]"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {/* Nav Links */}
        <nav className="flex  flex-1 ml-12 lg:ml-24 gap-6 lg:gap-12 text-[0.9rem] lg:text-[1rem] font-medium text-black uppercase">
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="/" className={linkClasses("/")}>
              Home
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="/about" className={linkClasses("/about")}>
              About Us
            </Link>
          </motion.div>
          
          {/* Services with Dropdown */}
          <motion.div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <Link href="/services" className={linkClasses("/services")}>
              Services
            </Link>
            
            {/* Dropdown Menu */}
            <AnimatePresence>
              {servicesOpen && (
                <motion.div 
                  className="absolute top-full left-0 mt-0 w-56 bg-white border border-[#c2c2c2] shadow-lg z-50"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {services.map((service, index) => (
                    <motion.div
                      key={service.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                    >
                      <Link
                        href={service.href}
                        className="block px-6 py-3 text-sm font-medium text-black hover:bg-[#f8f8f8] hover:text-[#cc3f27] transition-colors duration-200 border-b border-[#f0f0f0] last:border-b-0 "
                      >
                        {service.name}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="/products" className={linkClasses("/products")}>
              Product
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="/steel-grades" className={linkClasses("/steel-grades")}>
              Steel Grades
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Link href="/contact" className={linkClasses("/contact")}>
              Contact Us
            </Link>
          </motion.div>
        </nav>

        {/* CTA Button */}
        <motion.div 
          className="px-4 lg:px-6 lg:mr-14 h-full"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              href="/quote"
              className="bg-[#c0392b] text-white text-[0.9rem] lg:text-[1rem] font-bold px-6 lg:px-8 py-4 lg:py-5 uppercase tracking-wide flex items-center gap-1 hover:bg-[#a93226]"
            >
              Request a Quote 
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            className="md:hidden border-t border-[#c2c2c2] bg-white"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <motion.nav 
              className="flex flex-col px-6 py-4 text-[0.95rem] font-medium text-black uppercase"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/products", label: "Product" },
                { href: "/steel-grades", label: "Steel Grades" },
                { href: "/contact", label: "Contact Us" }
              ].map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link 
                    href={item.href} 
                    className={linkClasses(item.href)} 
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                <Link
                  href="/quote"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 bg-[#c0392b] text-white text-[0.9rem] font-bold px-6 py-3 uppercase tracking-wide flex items-center gap-1 hover:bg-[#a93226]"
                >
                  Request a Quote <span><ArrowUpRight className="w-5 h-5 ml-2" /></span>
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}


// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useState } from "react";
// import { ArrowUpRight, Menu, X } from "lucide-react";

// export function Header() {
//   const pathname = usePathname();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);

//   const linkClasses = (href: string) =>
//     pathname === href
//       ? "lg:py-3 py-2 border-t-4 border-[#cc3f27] text-[#cc3f27] hover:text-[#c0392b] block"
//       : "lg:py-4 py-2 hover:text-[#c0392b] block";

//   const services = [
//     { name: "Annealing", href: "/services/annealing" },
//     { name: "Stress Relieving", href: "/services/stress-relieving" },
//     { name: "Vacuum Hardening", href: "/services/vacuum-hardening" },
//     { name: "Vacuum Tempering", href: "/services/vacuum-tempering" }
//   ];

//   return (
//     <header className="border-b border-[#c2c2c2]">
//       {/* Top Bar */}
//       <div className="flex  lg:flex-row items-center justify-between mx-auto px-4 lg:px-12">
//         {/* Logo */}
//         <div className="flex items-center border-r lg:border-r border-[#c2c2c2] px-6 lg:px-10 py-4">
//           <img src="/logo-header.png" alt="Shiv Heat Tech" className="md:w-[183px] md:h-[79px] w-[120px] h-[55px] object-contain" />
//         </div>

//         {/* Contact Info */}
//         <div className="hidden md:flex flex-1 justify-end gap-8 lg:gap-14 px-6 lg:px-20 py-4 text-sm lg:text-[0.9375rem] text-[#000000]">
//           <div className="flex items-center gap-2 lg:gap-4">
//             <img
//               src="/calling.png"
//               alt="call"
//               className="w-5 h-5 text-[#cc3f27] object-cover"
//             />
//             <span>+91 81530 71978</span>
//           </div>
//           <div className="flex items-center gap-2 lg:gap-4">
//             <img
//               src="/message.png"
//               alt="email"
//               className="w-5 h-5 text-[#cc3f27] object-cover"
//             />
//             <span>sales@shivhealthtech.com</span>
//           </div>
//           <div className="flex items-center gap-2 lg:gap-4">
//             <img
//               src="/location.png"
//               alt="map"
//               className="w-5 h-5 text-[#cc3f27] object-cover"
//             />
//             <span>Plot No70, Savli GIDC, Vadodara</span>
//           </div>
//         </div>

//         {/* Mobile Menu Toggle */}
//         <button
//           className="md:hidden ml-auto p-3"
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           {mobileOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Bottom Nav */}
//       <div className="hidden md:flex justify-between border-t border-[#c2c2c2]">
//         {/* Nav Links */}
//         <nav className="flex  flex-1 ml-12 lg:ml-24 gap-6 lg:gap-12 text-[0.9rem] lg:text-[1rem] font-medium text-black uppercase">
//           <Link href="/" className={linkClasses("/")}>
//             Home
//           </Link>
//           <Link href="/about" className={linkClasses("/about")}>
//             About Us
//           </Link>
          
//           {/* Services with Dropdown */}
//           <div 
//             className="relative"
//             onMouseEnter={() => setServicesOpen(true)}
//             onMouseLeave={() => setServicesOpen(false)}
//           >
//             <Link href="/services" className={linkClasses("/services")}>
//               Services
//             </Link>
            
//             {/* Dropdown Menu */}
//             <div className={`absolute top-full left-0 mt-0 w-56 bg-white border border-[#c2c2c2] shadow-lg transform transition-all duration-300 ease-in-out z-50 ${
//               servicesOpen 
//                 ? 'opacity-100 translate-y-0 visible' 
//                 : 'opacity-0 -translate-y-2 invisible'
//             }`}>
//               {services.map((service) => (
//                 <Link
//                   key={service.href}
//                   href={service.href}
//                   className="block px-6 py-3 text-sm font-medium text-black hover:bg-[#f8f8f8] hover:text-[#cc3f27] transition-colors duration-200 border-b border-[#f0f0f0] last:border-b-0"
//                 >
//                   {service.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
          
//           <Link href="/products" className={linkClasses("/products")}>
//             Product
//           </Link>
//           <Link href="/steel-grades" className={linkClasses("/steel-grades")}>
//             Steel Grades
//           </Link>
//           <Link href="/contact" className={linkClasses("/contact")}>
//             Contact Us
//           </Link>
//         </nav>

//         {/* CTA Button */}
//         <div className="px-4 lg:px-6 lg:mr-14 h-full">
//           <Link
//             href="/quote"
//             className="bg-[#c0392b] text-white text-[0.9rem] lg:text-[1rem] font-bold px-6 lg:px-8 py-4 lg:py-5 uppercase tracking-wide flex items-center gap-1 hover:bg-[#a93226]"
//           >
//             Request a Quote <span><ArrowUpRight className="w-5 h-5 ml-2" /></span>
//           </Link>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {mobileOpen && (
//         <div className="md:hidden border-t border-[#c2c2c2] bg-white">
//           <nav className="flex flex-col px-6 py-4 text-[0.95rem] font-medium text-black uppercase">
//             <Link href="/" className={linkClasses("/")} onClick={() => setMobileOpen(false)}>
//               Home
//             </Link>
//             <Link href="/about" className={linkClasses("/about")} onClick={() => setMobileOpen(false)}>
//               About Us
//             </Link>
//             <Link href="/services" className={linkClasses("/services")} onClick={() => setMobileOpen(false)}>
//               Services
//             </Link>
//             <Link href="/products" className={linkClasses("/products")} onClick={() => setMobileOpen(false)}>
//               Product
//             </Link>
//             <Link href="/steel-grades" className={linkClasses("/steel-grades")} onClick={() => setMobileOpen(false)}>
//               Steel Grades
//             </Link>
//             <Link href="/contact" className={linkClasses("/contact")} onClick={() => setMobileOpen(false)}>
//               Contact Us
//             </Link>
//             <Link
//               href="/quote"
//               onClick={() => setMobileOpen(false)}
//               className="mt-4 bg-[#c0392b] text-white text-[0.9rem] font-bold px-6 py-3 uppercase tracking-wide flex items-center gap-1 hover:bg-[#a93226]"
//             >
//               Request a Quote <span><ArrowUpRight className="w-5 h-5 ml-2" /></span>
//             </Link>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }