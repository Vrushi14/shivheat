import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
            <p className="text-gray-600 mb-12">Get in touch with our team for your heat treatment needs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" className="w-full p-3 border border-gray-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea rows={5} className="w-full p-3 border border-gray-300 rounded-lg"></textarea>
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700">Send Message</Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Phone className="w-8 h-8 text-red-600" />
                    <div>
                      <h3 className="font-bold">Phone</h3>
                      <p className="text-gray-600">+91 81308 71878</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Mail className="w-8 h-8 text-red-600" />
                    <div>
                      <h3 className="font-bold">Email</h3>
                      <p className="text-gray-600">sales@shivheattech.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <MapPin className="w-8 h-8 text-red-600" />
                    <div>
                      <h3 className="font-bold">Address</h3>
                      <p className="text-gray-600">
                        Plot No.70, Shed GDC, Manjusar,
                        <br />
                        Vadodara - 391775
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
