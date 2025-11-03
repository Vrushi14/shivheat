import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import ServiceTemplate from "@/components/templates/service-template"

const vacuumHardeningData = {
  title: "VACUUM HARDENING",
  banner: "/hardening-banner.jpg",
  subtitle: "High-Precision, Clean Heat Treatment",
  description:
    "At Shiv Heat-Tech (Bharat) Pvt. Ltd., we understand that when it comes to critical components, there's no room for compromise. Our vacuum hardening services are designed to deliver exceptional hardness, durability, and dimensional accuracy—without affecting the surface quality of your parts.",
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
      question: "What is annealing and what does it achieve?",
      answer:
        "Annealing is a heat treatment process that softens steel by heating it above the critical temperature and cooling slowly. It improves ductility, reduces hardness, relieves stresses, and refines the grain structure for better machinability and formability.",
    },
    {
      question: "What are the different types of annealing processes?",
      answer:
        "We offer full annealing (complete softening), process annealing (partial softening for cold-worked materials), spheroidizing (for maximum softness), and stress relief annealing. Each type is selected based on your specific material and application requirements.",
    },
    {
      question: "How does annealing improve machinability?",
      answer:
        "Annealing reduces hardness and creates a uniform, soft microstructure that cuts more easily. This results in longer tool life, better surface finishes, reduced cutting forces, and improved chip formation during machining operations.",
    },
    {
      question: "What materials can be annealed?",
      answer:
        "We can anneal carbon steels, alloy steels, tool steels, and stainless steels. The specific annealing parameters are adjusted based on the material composition and desired final properties.",
    },
    {
      question: "When should annealing be performed in the manufacturing process?",
      answer:
        "Annealing is typically performed before machining to improve machinability, after cold working to restore ductility, or as an intermediate step between forming operations to prevent cracking and improve formability.",
    },
    {
      question: "How long does the annealing process take?",
      answer:
        "Annealing cycles vary from 4-24 hours depending on material type, section thickness, and annealing type. Full annealing requires longer cycles than process annealing, and thicker sections need extended heating and cooling times.",
    },
    {
      question: "Will annealing affect the surface finish of my parts?",
      answer:
        "Our controlled atmosphere annealing prevents oxidation and decarburization, maintaining surface quality. Parts emerge with minimal surface changes and often improved surface condition compared to conventional annealing methods.",
    },
    {
      question: "Can annealing remove work hardening from cold-formed parts?",
      answer:
        "Yes, process annealing is specifically designed to remove work hardening effects from cold forming, drawing, or bending operations. This restores ductility and allows for additional forming without cracking.",
    },
    {
      question: "What hardness levels can be achieved through annealing?",
      answer:
        "Annealing can reduce hardness to the lowest possible levels for each material grade. Typical results range from 120-200 HB for carbon steels, with exact values depending on material composition and annealing type.",
    },
    {
      question: "Is annealing reversible, and can parts be hardened later?",
      answer:
        "Yes, annealing is completely reversible. Annealed parts can be subsequently hardened and tempered to achieve the desired final properties. This makes annealing an excellent intermediate treatment in multi-step processing.",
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