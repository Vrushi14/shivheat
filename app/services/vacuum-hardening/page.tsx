import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import ServiceTemplate from "@/components/templates/service-template"

const vacuumHardeningData = {
  title: "VACUUM HARDENING",
  banner: "/hardening-banner.jpg",
  subtitle: "High-Precision, Clean Heat Treatment",
  description:
    "At Shiv Heat-Tech (Bharat) Pvt. Ltd. we understand that when it comes to critical components, there's no room for compromise. Our vacuum hardening services are designed to deliver exceptional hardness, durability, and dimensional accuracy—without affecting the surface quality of your parts.",
  additionalInfo:
    "Whether you're manufacturing high-performance tools or precision parts for aerospace, automotive, or medical applications, we're here to help you get the results you need—consistently and reliably.",
  processTitle: "What Is Vacuum Hardening?",
  processSubtitle: "High-Precision, Clean Heat Treatment",
  processDescription:
    "Vacuum hardening is a heat treatment process carried out in a specially designed vacuum furnace. In this process, steel parts are heated to a specific temperature (called austenitizing), held for a precise duration, and then cooled (quenched) using high-pressure inert gas.",
  processDetails:
    "The big advantage? This process takes place in a completely controlled, oxygen-free environment, so your components come out:",
  benefits: [
    "Hard and wear-resistant",
    "Bright and clean (no scale, oxidation, or decarburization)",
    "Dimensionally accurate with minimal distortion",
  ],
  conclusion:
    "This makes vacuum hardening the go-to choice for parts that need to meet tight tolerances and perform under stress.",
  industries: [
    "Automotive & auto component manufacturers",
    "Aerospace & defense",
    "Tool and die makers",
    "Industrial machinery and equipment",
    "Medical and surgical tool manufacturers",
    "General engineering and precision industries",
  ],
  faqs: [
    {
      question: "What is vacuum hardening and how does it work?",
      answer:
        "Vacuum hardening is a heat treatment process where steel components are heated in a vacuum furnace to a high temperature (austenitizing), then rapidly cooled using high-pressure inert gas. This process improves hardness, strength, and wear resistance while keeping the surface clean and oxidation-free.",
    },
    {
      question: "What are the advantages of vacuum hardening over conventional hardening?",
      answer:
        "Vacuum hardening offers several advantages:\n• No surface oxidation or scaling\n• Minimal distortion in parts\n• High precision and consistency\n• Clean, bright surface finish\n• Environmentally friendly, with no oil or salt residue",
    },
    {
      question: "Which materials can be vacuum hardened?",
      answer:
        "Common materials that respond well to vacuum hardening include:\n• Tool steels (e.g., D2, H13, M2)\n• Low Alloyed tool steels\n• Martensitic stainless steels (e.g., 420, 440C)\n• Custom or proprietary grades (subject to testing)",
    },
    {
      question: "Is vacuum hardening suitable for high-precision components?",
      answer:
        "Yes. Vacuum hardening is ideal for precision components due to its controlled environment and minimal distortion. It’s often used for tools, dies, aerospace parts, and medical equipment where accuracy is critical.",
    },
    {
      question: "Will vacuum hardening affect the surface finish of my components?",
      answer:
        "This depends on the crop section and the design of the Dies and Moulds. One of the key benefits of vacuum hardening is that it preserves a clean, bright surface. There's no oxidation, decarburization, or scaling—making it perfect for components that require excellent surface appearance.",
    },
    {
      question: "How do I know if my part is suitable for vacuum hardening?",
      answer:
        "If your component is made from a hard enable alloy or tool steel and requires high surface quality and dimensional accuracy, it’s likely a good candidate. Our experts at Shiv Heat-Tech can evaluate your material and application to confirm suitability.",
    },
    {
      question: "What industries benefit most from vacuum hardening?",
      answer:
        "Vacuum hardening is widely used in:\n• Automotive\n• Aerospace and defense\n• Tool and die manufacturing\n• Medical devices\n• Precision machinery\nThese industries rely on high-performance parts with tight tolerances and wear resistance.",
    },
    {
      question: "What is the typical turnaround time for vacuum hardening services?",
      answer:
        "Turnaround time depends on job size and complexity, but we typically process standard jobs within 3–5 working days. Urgent jobs can be expedited upon request.",
    },
    {
      question: "Do you offer tempering or post-treatment services after vacuum hardening?",
      answer:
        "Yes. We offer full post-treatment services including:\n• Tempering (single or double cycle)\n• Cryogenic(Outsource) or sub-zero treatment\n• Stress relieving\n• Hardness testing and certification",
    },
    {
      question: "Why should I choose Shiv Heat-Tech for vacuum hardening services?",
      answer:
        "Shiv Heat-Tech (Bharat) Pvt. Ltd. offers:\n• Over 20 years of experience in heat treatment\n• Modern vacuum furnace technology\n• In-house quality control and metallurgical support\n• Fast turnaround and reliable, consistent results",
    },
  ],
}

export default function VacuumHardeningPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ServiceTemplate data={vacuumHardeningData} />
      <Footer />
    </div>
  )
}