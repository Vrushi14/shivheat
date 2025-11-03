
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

export default function StressRelievingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ServiceTemplate data={stressRelievingData} />
      <Footer />
    </div>
  )
}