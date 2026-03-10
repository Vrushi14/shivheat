"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Global variable to track if header has animated (persists across page navigations)
let hasHeaderAnimated = false;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [shouldAnimate, setShouldAnimate] = useState(!hasHeaderAnimated);

  useEffect(() => {
    if (!hasHeaderAnimated) {
      hasHeaderAnimated = true;
    }
  }, []);

  const linkClasses = (href: string) =>
    pathname === href
      ? "lg:py-3 py-2 border-t-4 border-[#cc3f27] text-[#cc3f27] hover:text-[#c0392b] block"
      : "lg:py-4 py-2 hover:text-[#c0392b] block";

  const services = [
    
    { name: "Vacuum Hardening", href: "/services/vacuum-hardening" },
    { name: "Vacuum Tempering", href: "/services/vacuum-tempering" },
    { name: "Stress Relieving", href: "/services/stress-relieving" },
    { name: "Annealing", href: "/services/annealing" },
  ];

  return (
    <motion.header 
      className="border-b border-[#c2c2c2] relative z-30"
      initial={shouldAnimate ? { y: -100, opacity: 0 } : { y: 0, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
    >
      {/* Top Bar */}
      <div className="flex lg:flex-row items-center justify-between mx-auto px-4 lg:px-12">
        {/* Logo */}
        <Link href="/">
          <motion.div 
            className="flex items-center border-r lg:border-r border-[#c2c2c2] px-6 lg:px-10 py-4 cursor-pointer"
            initial={shouldAnimate ? { x: -50, opacity: 0 } : { x: 0, opacity: 1 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: shouldAnimate ? 0.6 : 0, delay: shouldAnimate ? 0.2 : 0 }}
            whileHover={{ scale: 1.05 }}
          >
            <Image 
              src="/logosvg.svg" 
              alt="Shiv Heat Tech" 
              width={183}
              height={79}
              className="md:w-[183px] md:h-[79px] w-[120px] h-[55px] object-contain"
              priority
            />
          </motion.div>
        </Link>

        {/* Contact Info */}
        <motion.div 
          className="hidden md:flex flex-1 justify-end gap-8 lg:gap-14 px-6 lg:px-20 py-4 text-sm lg:text-[0.9375rem] text-[#000000]"
          initial={shouldAnimate ? { x: 50, opacity: 0 } : { x: 0, opacity: 1 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: shouldAnimate ? 0.6 : 0, delay: shouldAnimate ? 0.3 : 0 }}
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
            <span>+91 927 430 4223</span>
            <span>/</span>
            <span>+91 815 307 1978</span>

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
            <span>Plot No 70, Savli GIDC, Vadodara</span>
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
        initial={shouldAnimate ? { y: 20, opacity: 0 } : { y: 0, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: shouldAnimate ? 0.5 : 0, delay: shouldAnimate ? 0.4 : 0 }}
      >
        {/* Nav Links */}
        <nav className="flex flex-1 ml-12 lg:ml-24 gap-6 lg:gap-12 text-[0.9rem] lg:text-[1rem] font-medium text-black uppercase">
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
            <div className={linkClasses("/services")}>
              Services
            </div>
            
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
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block px-6 py-3 text-sm font-medium text-black hover:bg-[#f8f8f8] hover:text-[#cc3f27] transition-colors duration-200 border-b border-[#f0f0f0] last:border-b-0"
                    >
                      {service.name}
                    </Link>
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
            <Link href="/blog" className={linkClasses("/blog")}>
              Blog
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
          initial={shouldAnimate ? { x: 30, opacity: 0 } : { x: 0, opacity: 1 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, delay: shouldAnimate ? 0.5 : 0 }}
        >
          <motion.div
            // whileHover={{ scale: 1.05, y: -2 }}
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
                { href: "/about", label: "About Us" }
              ].map((item) => (
                <Link 
                  key={item.href}
                  href={item.href} 
                  className={linkClasses(item.href)} 
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Services Dropdown */}
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className={`${linkClasses("/services")} w-full text-left flex items-center justify-between`}
                >
                  <p className="text-[1rem] sm:text-base">Services</p>
                  <motion.span
                    animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <X size={20} className={mobileServicesOpen ? "" : "rotate-45"} />
                  </motion.span>
                </button>
                
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 py-2 space-y-1">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            className="block py-2 text-sm text-gray-600 hover:text-[#cc3f27] transition-colors"
                            onClick={() => {
                              setMobileOpen(false);
                              setMobileServicesOpen(false);
                            }}
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { href: "/products", label: "Product" },
                { href: "/steel-grades", label: "Steel Grades" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact Us" },
                { href: "/quote", label: "Request a Quote" }
              ].map((item) => (
                <Link 
                  key={item.href}
                  href={item.href} 
                  className={linkClasses(item.href)} 
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}