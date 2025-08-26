import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4">
          {/* Top contact bar */}
          <div className="flex flex-wrap items-center justify-between py-2 text-sm text-gray-600 border-b">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-600" />
                <span>Call Us : +91 81308 71878</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-600" />
                <span>Mail : sales@shivheattech.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-600" />
                <span>Address : Plot No.70, Shed GDC, Manjusar, Vadodara - 391775</span>
              </div>
            </div>
          </div>

          {/* Main navigation */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-red-600">SHIV</div>
              <div className="ml-2 text-sm text-gray-600">HEAT TECH</div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-red-600 font-medium">
                HOME
              </a>
              <a href="#" className="text-gray-700 hover:text-red-600">
                ABOUT US
              </a>
              <a href="#" className="text-gray-700 hover:text-red-600">
                SERVICES
              </a>
              <a href="#" className="text-gray-700 hover:text-red-600">
                PRODUCT
              </a>
              <a href="#" className="text-gray-700 hover:text-red-600">
                STEEL GRADES
              </a>
              <a href="#" className="text-gray-700 hover:text-red-600">
                CONTACT US
              </a>
            </nav>

            <Button className="bg-red-600 hover:bg-red-700 text-white px-6">
              REQUEST A QUOTE
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative h-[600px] bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero-background.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              PRECISION HEAT,
              <br />
              METAL EXCELLENCE
              <br />
              BEST PERFORMANCE
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Delivering advanced heat treatment solutions engineered
              <br />
              for strength, consistency, and reliability.
            </p>
            <div className="flex gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                Explore Our Services
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black px-8 py-3 bg-transparent"
              >
                Get In Touch
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/industrial-heat-treatment-equipment-with-circular-.png"
                alt="Heat treatment equipment"
                width={500}
                height={400}
                className="rounded-lg"
              />
            </div>
            <div>
              <div className="text-sm text-red-600 font-medium mb-2">ABOUT SHIV HEAT TECH BHARAT PVT LTD</div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Engineering Excellence
                <br />
                in Heat Treatment
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With over two decades of excellence, Shiv Heat tech Bharat Pvt Ltd is a trusted name in the field of
                metallurgical and heat treatment. Based in Gujarat, we specialize in providing premium quality Vacuum
                Heat Treatment, process and services across industries – from automotive and aerospace to defence and
                heavy engineering.
              </p>

              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">WHY CHOOSE US?</h3>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    State-of-the-art facilities
                  </li>
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    ISO certified processes
                  </li>
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Skilled technical team
                  </li>
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Quick turnaround and reliable delivery
                  </li>
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Tailored solutions for diverse steel grades and components
                  </li>
                </ul>
              </div>

              <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 bg-transparent">
                READ MORE ABOUT US
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="text-sm text-red-600 font-medium mb-2">OUR SERVICES</div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Comprehensive Heat
                <br />
                Treatment Solutions
              </h2>
            </div>
            <div>
              <p className="text-gray-600 leading-relaxed">
                We offer a full range of metallurgical services designed to enhance durability, strength, and
                metallurgical integrity.
              </p>
            </div>
          </div>

          {/* Service Tabs */}
          <div className="mt-12">
            <div className="flex flex-wrap border-b">
              <button className="px-8 py-4 bg-red-600 text-white font-medium">Vacuum Hardening</button>
              <button className="px-8 py-4 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200">
                Vacuum Tempering
              </button>
              <button className="px-8 py-4 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200">
                Stress Relieving
              </button>
              <button className="px-8 py-4 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200">Annealing</button>
            </div>

            {/* Service Content */}
            <div className="grid md:grid-cols-2 gap-12 py-12">
              <div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900">Vacuum Hardening</h3>
                <h4 className="text-xl text-gray-600 mb-6">High-Precision, Clean Heat Treatment</h4>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Enhance wear resistance and dimensional accuracy with our advanced vacuum hardening process. Ideal for
                  high-precision parts, this treatment delivers uniform hardness without oxidation – perfect for
                  aerospace, die, and tool components.
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    No surface scaling or decarburization
                  </li>
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Minimal distortion, even in complex shapes
                  </li>
                  <li className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Ideal for low alloy tool steels
                  </li>
                </ul>

                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 bg-transparent">
                  READ MORE
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <div>
                <Image
                  src="/metallic-industrial-components-with-geometric-patt.png"
                  alt="Metal components"
                  width={500}
                  height={400}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Sections */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Products Catered */}
            <Card className="bg-gray-800 border-gray-700 overflow-hidden">
              <div className="relative h-64">
                <Image
                  src="/industrial-metal-parts-and-components.png"
                  alt="Products catered"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 text-sm font-medium text-gray-900">
                  PRODUCTS CATERED
                </div>
              </div>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">
                  Products
                  <br />
                  Catered
                </h3>
              </CardContent>
            </Card>

            {/* Steel Grades */}
            <Card className="bg-gray-800 border-gray-700 overflow-hidden">
              <div className="relative h-64">
                <Image src="/steel-industrial-machinery-parts.png" alt="Steel grades" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 text-sm font-medium text-gray-900">
                  STEEL GRADES WE TREAT
                </div>
              </div>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">
                  Steel Grades
                  <br />
                  We Treat
                </h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Industries We Serve section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="text-sm text-red-600 font-medium mb-2">INDUSTRIES WE SERVE</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shaping the Core of Critical Components</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Shiv Heat tech Bharat Pvt Ltd provides solutions to leading manufacturers across sectors such as:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Automotive */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  HEAT TREATMENT FOR
                  <br />
                  AUTOMOTIVE COMPONENTS
                </h3>
                <div className="mb-6">
                  <Image
                    src="/automotive-parts-gears-bearings.png"
                    alt="Automotive components"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  We offer advanced heat treatment services for automotive parts such as gears, shafts, and fasteners to
                  enhance durability, wear resistance, and fatigue life. Trusted by OEMs and tier-one suppliers across
                  the Indian automotive industry.
                </p>
                <p className="font-medium text-gray-900 text-sm">What automotive parts can be heat treated?</p>
                <p className="text-gray-600 text-sm">
                  We specialize in hardening components such as camshafts, differential gears, drive shafts to meet
                  performance demands.
                </p>
              </CardContent>
            </Card>

            {/* Aerospace */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  PRECISION THERMAL PROCESSING
                  <br />
                  FOR AEROSPACE PARTS
                </h3>
                <div className="mb-6">
                  <Image
                    src="/commercial-airplane-sunset-aerospace.png"
                    alt="Aerospace industry"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Shiv Heat Tech provides high-precision vacuum and cryogenic treatment for aerospace components
                  requiring exceptional strength, dimensional stability, tolerances, and structural integrity for
                  critical parts. Ideal for turbines, landing gear, engine components, and aerospace fasteners.
                </p>
                <p className="font-medium text-gray-900 text-sm">
                  What aerospace components benefit from heat treatment?
                </p>
                <p className="text-gray-600 text-sm">
                  Landing gear, structural fasteners, high-speed bearings are commonly treated to ensure flight
                  reliability.
                </p>
              </CardContent>
            </Card>

            {/* Heavy Engineering */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  INDUSTRIAL HEAT TREATMENT FOR
                  <br />
                  HEAVY ENGINEERING
                </h3>
                <div className="mb-6">
                  <Image
                    src="/industrial-heavy-machinery-gears.png"
                    alt="Heavy engineering components"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  We deliver robust thermal processing for large-scale components in the heavy engineering sector.
                  Processes like vacuum hardening enhance wear resistance, structural stability and fatigue life.
                  Perfect for industrial shafts, hydraulic parts, and machine bases.
                </p>
                <p className="font-medium text-gray-900 text-sm">
                  Which heavy engineering parts need thermal treatment?
                </p>
                <p className="text-gray-600 text-sm">
                  Large gears and machine parts, and load-bearing frames benefit from normalized and stress-relieved
                  treatments.
                </p>
              </CardContent>
            </Card>

            {/* Railways */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  HEAT TREATMENT SERVICES
                  <br />
                  FOR RAILWAYS
                </h3>
                <div className="mb-6">
                  <Image
                    src="/modern-high-speed-train.png"
                    alt="Railway industry"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Our specialized treatments enhance the durability of railway components operating under extreme
                  stress. Processes like induction hardening and tempering improve toughness and wear resistance,
                  crucial for brake discs, couplings, brake pads, and rolling stock axles/wheels.
                </p>
                <p className="font-medium text-gray-900 text-sm">What railway parts are typically heat treated?</p>
                <p className="text-gray-600 text-sm">
                  Axles, wheels, shafts, and coupling components require heat treatment to withstand high load cycles
                  and abrasion.
                </p>
              </CardContent>
            </Card>

            {/* Oil & Gas */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  CORROSION-RESISTANT HEAT
                  <br />
                  TREATMENT FOR OIL & GAS
                </h3>
                <div className="mb-6">
                  <Image
                    src="/offshore-oil-rig-sunset.png"
                    alt="Oil and gas industry"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  We provide thermal solutions for oilfield equipment exposed to harsh pressure, salt, and corrosive
                  conditions. Vacuum and cryogenic treatments improve corrosion resistance and mechanical properties.
                  Suitable for valves, drilling tools, couplings, and wellhead components.
                </p>
                <p className="font-medium text-gray-900 text-sm">How does heat treatment help in oil and gas?</p>
                <p className="text-gray-600 text-sm">
                  Corrosion resistance and corrosion resistance, extending the service life of downhole and surface
                  equipment.
                </p>
              </CardContent>
            </Card>

            {/* Tool & Die */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="p-1">
                <div className="h-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-t-lg"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  TOOL & DIE HARDENING FOR MAXIMUM
                  <br />
                  PERFORMANCE
                </h3>
                <div className="mb-6">
                  <Image
                    src="/precision-cutting-tools-dies.png"
                    alt="Precision tools and dies"
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Our heat treatment processes improve the hardness, toughness, and wear resistance of precision tools
                  and dies. Ideal for cutting tools, forging dies, stamping punches, and forming tools. Processes
                  include vacuum hardening, tempering, and cryogenic stabilization.
                </p>
                <p className="font-medium text-gray-900 text-sm">Why is heat treatment important for tooling?</p>
                <p className="text-gray-600 text-sm">
                  It helps maintain edge sharpness, prevents cracking under stress, and ensures dimensional stability in
                  specific use.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-sm text-red-600 font-medium mb-2">TESTIMONIALS</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proven Results.
              <br />
              Real Feedback.
            </h2>
            <p className="text-gray-600 mb-12">
              Hear from the directors and engineers who rely on Shiv Heat Tech for precision, performance, and
              consistency.
            </p>

            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <Image
                      src="/testimonial-avatar.png"
                      alt="Ravi Patel"
                      width={80}
                      height={80}
                      className="rounded-full"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-bold text-gray-900">Ravi Patel</h4>
                        <p className="text-gray-600 text-sm">Director at Tandem Pvt Ltd</p>
                      </div>
                      <div className="text-red-600 font-bold">Tandem</div>
                    </div>
                    <blockquote className="text-lg text-gray-900 mb-4">
                      "Exceptional quality and reliability every time."
                    </blockquote>
                    <p className="text-gray-600 leading-relaxed">
                      "We've been working with Shiv Heat Tech for over five years, and their consistency in quality and
                      turnaround time is unmatched. Their vacuum hardening and stress-relieving processes have
                      significantly improved the performance of our precision components. A truly dependable partner in
                      our supply chain."
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial dots */}
            <div className="flex justify-center mt-8 gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer section */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center mb-6">
                <div className="text-2xl font-bold text-red-600">SHIV</div>
                <div className="ml-2 text-sm text-gray-400">HEAT TECH</div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Shiv Heat tech Bharat Pvt Ltd is a leading provider of precision heat treatment services, serving
                industries like automotive, aerospace, railways, and heavy engineering. With advanced technology and a
                commitment to quality, we deliver metallurgical excellence at every stage.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="text-xs">f</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="text-xs">@</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="text-xs">in</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="text-xs">yt</span>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-bold mb-6">CONTACT INFORMATION</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 mb-2">
                    Plot No.70, Shed GDC, Manjusar,
                    <br />
                    Vadodara - 391775
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">+91 81308 71878 / +91 81308 71878</p>
                </div>
                <div>
                  <p className="text-gray-400">sales@shivheattech.com</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6">QUICK LINKS</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Product
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Steel Grades
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-wrap items-center justify-between">
            <p className="text-gray-400 text-sm">
              Copyright © 2025 Shiv Heat tech Bharat Pvt Ltd - All Rights Reserved
            </p>
            <p className="text-gray-400 text-sm">Design And Developed by Agam Creative</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
