export function Footer() {
  return (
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
          <p className="text-gray-400 text-sm">Copyright © 2025 Shiv Heat tech Bharat Pvt Ltd - All Rights Reserved</p>
          <p className="text-gray-400 text-sm">Design And Developed by Agam Creative</p>
        </div>
      </div>
    </footer>
  )
}
