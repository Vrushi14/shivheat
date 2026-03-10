// "use client";
// import Image from "next/image";
// import Link from "next/link";

// export function Footer() {
//   return (
//     <footer className="bg-[#0E181E] text-white">
//       <div className="container mx-auto px-6 lg:px-12  grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-[#C2C2C2]   ">
//         {/* Left Section */}
//         <div className="space-y-6 col-span-2 py-12  ">
//           {/* Logo */}
//           <div className="flex items-center gap-2">
//             <Image
//               src="/logo-footer.png" // replace with actual logo path
//               alt="Shiv Heat Tech"
//               width={170}
//               height={80}
//               className="object-cover"
//             />
            
//           </div>

//           {/* Description */}
//           <p className="text-normal text-[1rem] md:max-w-md leading-7">
//             Shiv Heat tech Bharat Pvt Ltd is a leading provider of precision heat
//             treatment services, serving industries like automotive, aerospace,
//             railways, and heavy engineering. With advanced technology and a
//             commitment to quality, we deliver metallurgical excellence at every
//             stage.
//           </p>

//           {/* Social Media Icons */}
//           <div className="flex items-center gap-2  text-white">
//             <Link href="#">
//               <img src="/facebook.png" alt="Facebook" className="w-10 h-10 object-cover  " />
          
//             </Link>
//             <Link href="#">
//               <img src="/instagram.png" alt="Instagram" className="w-10 h-10 object-cover " />
//             </Link>
//             <Link href="#">
//               <img src="/whatsapp.png" alt="Whatsapp" className="w-10 h-10 object-cover" />
//             </Link>
//             <Link href="#">
//               <img src="/youtube.png" alt="Youtube" className="w-10 h-10 object-cover" />
//             </Link>
//             {/* Certifications */}
//           <div className="flex gap-4 ml-8 items-center">
//             <Image
//               src="/eco-friendly.png"
//               alt="ISO Certification"
//               width={50}
//               height={50}
//             />
//             <Image
//               src="/made-in-india.png"
//               alt="Government Logo"
//               width={80}
//               height={50}
//             />
//             <Image
//               src="/msme.png"
//               alt="MSME"
//               width={100}
//               height={50}
//             />
//           </div>
//           </div>

          
//         </div>

//         {/* Middle Section */}
//         <div className=" border max-w-none px-0 mx-0 w-full border-y-0 border-l-0  border-r-[#C2C2C2]  ">
//           <h3 className="text-white font-bold text-[1rem] pt-32 mb-8">CONTACT INFORMATION</h3>
//           <p className="text-[1rem] font-normal leading-relaxed">
//             Plot No70, Savli GIDC, Manjusar, <br />
//             Vadodara - 391775
//           </p>
//           <p className="mt-3 text-[1rem] font-normal leading-relaxed">+91 81530 71978 // +91 81530 71978</p>
//           <p className="mt-3 text-[1rem] font-normal leading-relaxed">sales@shivhealthtech.com</p>
//         </div>

//         {/* <div className="bg-red-500 h-full w-2"></div> */}

//         {/* Right Section */}
//         <div className=" mt-32 ml-20">
//           <h3 className="text-white font-bold text-[1rem] mb-8">QUICK LINKS</h3>
//           <ul className="space-y-2 text-[1rem] font-normal leading-relaxed ">
//             <li><Link href="/" className="hover:text-white">Home</Link></li>
//             <li><Link href="/about" className="hover:text-white">About Us</Link></li>
//             <li><Link href="/services" className="hover:text-white">Services</Link></li>
//             <li><Link href="/product" className="hover:text-white">Product</Link></li>
//             <li><Link href="/steel-grades" className="hover:text-white">Steel Grades</Link></li>
//             <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="container mx-auto leading-7 px-6 lg:px-12 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-[#ffffff]">
//         <p>
//           Copyright © 2025 Shiv Heat tech Bharat Pvt Ltd. All Rights Reserved
//         </p>
//         <p className="mt-2 md:mt-0">Design and Developed by Agnes Creative</p>
//       </div>
//     </footer>
//   );
// }

"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

export function Footer() {
  return (
    <motion.footer 
      className="bg-[#0E181E] text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 border-b border-[#C2C2C2]">
        {/* Left Section */}
        <motion.div 
          className="space-y-6 col-span-2 py-8 sm:py-10 lg:py-12"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src="/logo-footer.png"
              alt="Shiv Heat Tech"
              width={170}
              height={80}
              className="object-cover w-[120px] sm:w-[150px] md:w-[170px] h-auto"
            />
          </motion.div>

          {/* Description */}
          <motion.p 
            className="text-normal text-[0.95rem] sm:text-[1rem] md:max-w-md leading-6 sm:leading-7"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Shiv Heat Tech Bharat Pvt. Ltd. is a leading provider of precision heat
            treatment services, serving industries like automotive, aerospace,
            railways, and heavy engineering. With advanced technology and a
            commitment to quality, we deliver metallurgical excellence at every
            stage.
          </motion.p>

          {/* Social Media Icons + Certifications */}
          <motion.div 
            className="flex flex-col sm:flex-row sm:items-center sm:justify-start gap-4 sm:gap-6"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2">
              {[
                { src: "/facebook.png", alt: "Facebook" },
                { src: "/instagram.png", alt: "Instagram" },
                { src: "/whatsapp.png", alt: "Whatsapp" },
                { src: "/youtube.png", alt: "Youtube" }
              ].map((social, index) => (
                <motion.div
                  key={social.alt}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href="#">
                    <img
                      src={social.src}
                      alt={social.alt}
                      className="w-9 h-9 sm:w-10 sm:h-10 object-cover"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Certifications group moves below on small screens */}
            <motion.div 
              className="flex gap-4 items-center mt-2 sm:mt-0 ml-0 sm:ml-8"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                <Image
                  src="/eco-friendly.png"
                  alt="ISO Certification"
                  width={50}
                  height={50}
                  className="w-[36px] sm:w-[50px] h-auto"
                />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                <Image
                  src="/made-in-india.png"
                  alt="Government Logo"
                  width={80}
                  height={50}
                  className="w-[60px] sm:w-[80px] h-auto"
                />
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                <Image
                  src="/msme.png"
                  alt="MSME"
                  width={100}
                  height={50}
                  className="w-[70px] sm:w-[100px] h-auto"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Middle Section */}
        <motion.div 
          className="border-r-0 md:border-r md:border-r-[#C2C2C2] px-0 mx-0 w-full"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-white font-bold text-[0.95rem] sm:text-[1rem] pt-6 sm:pt-8 md:pt-32 mb-4 sm:mb-8"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            CONTACT INFORMATION
          </motion.h3>
          <motion.p 
            className="text-[0.95rem] sm:text-[1rem] font-normal leading-relaxed"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            Plot No 70, Savli GIDC, Manjusar, <br />
            Vadodara - 391775
          </motion.p>
          <motion.p 
            className="mt-3 text-[0.95rem] sm:text-[1rem] font-normal leading-relaxed"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
          >
          +91 927 430 4223 //  +91 815 307 1978 
          </motion.p>
          <motion.p 
            className="mt-3 text-[0.95rem] sm:text-[1rem] font-normal leading-relaxed"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            viewport={{ once: true }}
          >
            sales@shivheattech.com <br />
            accounts@shivheattech.com <br />
            info@shivheattech.com <br />
            inquiry@shivheattech.com
          </motion.p>
        </motion.div>

        {/* Right Section */}
        <motion.div 
          className="mt-6 sm:mt-8 lg:mt-32 lg:ml-20"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-white font-bold text-[0.95rem] sm:text-[1rem] mb-4 sm:mb-8"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            QUICK LINKS
          </motion.h3>
          <ul className="space-y-2 text-[0.95rem] sm:text-[1rem] font-normal leading-relaxed">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Us" },
              { href: "/services/annealing", label: "Services" },
              { href: "/products", label: "Product" },
              { href: "/steel-grades", label: "Steel Grades" },
              { href: "/blog", label: "Blog" },
              { href: "/contact", label: "Contact Us" }
            ].map((link, index) => (
              <motion.li
                key={link.href}
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
              >
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div 
        className="container mx-auto leading-7 px-6 lg:px-12 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-[#ffffff]"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.p 
          className="text-center md:text-left w-full md:w-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          viewport={{ once: true }}
        >
          Copyright © 2025 Shiv Heat Tech Bharat Pvt Ltd. All Rights Reserved
        </motion.p>
        <p className="mt-2 md:mt-0 text-center md:text-right w-full md:w-auto">
          Design and Developed by{" "}
          <Link 
            href="https://agnescreative.agency" 
            target="_blank" 
            rel="noopener noreferrer"
            className="cursor-pointer hover:underline"
          >
            Agnes Creative
          </Link>
        </p>
      </motion.div>
    </motion.footer>
  );
}
