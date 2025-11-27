
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import ServiceTemplate from "@/components/templates/service-template"

const stressRelievingData = {
  title: "STRESS RELIEVING",
  banner: "/releiving-banner.jpg",
  subtitle: "Restore Dimensional Stability, Reduce Internal Stress, Improve Performance",
  description:
    "Our stress relieving services eliminate internal stresses that develop during manufacturing processes such as machining, welding, or forming. This treatment prevents distortion and cracking while improving dimensional stability.",
  additionalInfo:
    "Essential for maintaining precision in critical components, our stress relieving process ensures long-term stability and performance reliability in demanding applications.",
  processTitle: "What Is Stress Relieving?",
  processSubtitle: "Internal Stress Elimination Process",
  processDescription:
    "Stress relieving involves heating components to a temperature below the critical transformation point, holding at that temperature, and then cooling slowly. This process relieves internal stresses without significantly changing the microstructure.",
  processDetails: "The controlled heating and cooling process provides:",
  benefits: [
    "Elimination of internal stresses",
    "Prevention of distortion and cracking",
    "Improved dimensional stability",
    "Enhanced machinability and weldability",
  ],
  conclusion:
    "Stress relieving is crucial for components that must maintain precise dimensions and resist distortion during service.",
  industries: [
    "Welded fabrications and structures",
    "Machined precision components",
    "Cast iron and steel castings",
    "Pressure vessel components",
    "Heavy machinery parts",
    "Structural steel components",
  ],
  faqs: [
    {
      question: "What is the typical temperature for stress relieving?",
      answer:
        "The temperature usually ranges from 550°C to 750°C, depending on the type of metal. Ideally its 650°C.",
    },
    {
      question: "Will stress relieving affect hardness or strength?",
      answer:
        "No. Unlike other heat treatments like hardening or annealing, stress relieving is designed to reduce internal stress without significantly changing the material's mechanical properties.",
    },
    {
      question: "Which materials benefit most from stress relieving?",
      answer:
        "Welded structures, castings, forgings, and machined parts made from alloy steel, tool steel, and stainless steel and running dies which generates more stress during the production commonly undergo stress relieving.",
    },
    {
      question: "Is it necessary after welding or machining?",
      answer:
        "Yes. Both welding and heavy machining introduce high levels of residual stress. Stress relieving is crucial to prevent distortion, cracking, or warping during service.",
    },
    {
      question: "Can you handle large parts or bulk quantities?",
      answer:
        "Absolutely. Shiv Heat-Tech is equipped with large-capacity furnaces and experienced technicians to handle both small precision parts and large industrial components.",
    },
    {
      question: "What's the difference between normalizing and stress relieving?",
      answer:
        "Normalizing changes the grain structure and mechanical properties of a metal, while stress relieving retains the original structure and just removes internal stresses.",
    },
  ],
}

export default function StressRelievingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ServiceTemplate data={stressRelievingData} />
      <Footer />
    </div>
  )
}