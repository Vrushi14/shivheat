
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import ServiceTemplate from "@/components/templates/service-template"

const annealingData = {
  title: "ANNEALING SERVICE",
  banner: "/annealing-banner.jpg",
  subtitle: "Softening and Improving Material Properties",
  description:
    "Our annealing services provide controlled heating and cooling to soften materials, improve ductility, and refine grain structure. This process enhances machinability and prepares materials for further processing or forming operations.",
  additionalInfo:
    "Whether you need full annealing, process annealing, or spheroidizing, our controlled atmosphere furnaces deliver consistent results while maintaining surface quality.",
  processTitle: "What Is Annealing?",
  processSubtitle: "Material Softening and Refinement",
  processDescription:
    "Annealing involves heating steel above its critical temperature, holding at that temperature to allow complete transformation, and then cooling slowly to produce a soft, ductile structure with refined grain size.",
  processDetails: "Our annealing process delivers:",
  benefits: [
    "Improved ductility and formability",
    "Enhanced machinability",
    "Stress relief and grain refinement",
    "Uniform material properties",
  ],
  conclusion:
    "Annealing is essential for preparing materials for machining, forming, or when maximum ductility is required.",
  industries: [
    "Wire and rod manufacturers",
    "Sheet metal forming operations",
    "Machining and fabrication shops",
    "Cold forming applications",
    "Spring manufacturing",
    "General engineering applications",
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

export default function AnnealingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ServiceTemplate data={annealingData} />
      <Footer />
    </div>
  )
}
