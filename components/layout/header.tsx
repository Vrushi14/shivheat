import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react"

export function Header() {
  return (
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
  )
}
