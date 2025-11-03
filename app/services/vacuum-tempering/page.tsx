
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import ServiceTemplate from "@/components/templates/service-template"

const vacuumTemperingData = {
  title: "VACUUM TEMPERING",
  banner: "/tempering-banner.jpg",
  subtitle: "Precision Temperature Control for Optimal Performance",
  description:
    "Our vacuum tempering services provide precise temperature control in a controlled atmosphere, ensuring optimal mechanical properties while maintaining surface quality. This process reduces brittleness and internal stresses in hardened steel components.",
  additionalInfo:
    "Perfect for achieving the ideal balance between hardness and toughness, our vacuum tempering process delivers consistent results for critical applications across various industries.",
  processTitle: "What Is Vacuum Tempering?",
  processSubtitle: "Controlled Atmosphere Heat Treatment",
  processDescription:
    "Vacuum tempering is performed after hardening to reduce brittleness and relieve internal stresses. The process involves heating hardened steel to a specific temperature below the critical point in a vacuum environment, then cooling it in a controlled manner.",
  processDetails: "This controlled process ensures:",
  benefits: [
    "Reduced brittleness while maintaining hardness",
    "Improved toughness and impact resistance",
    "Stress relief without surface oxidation",
    "Precise temperature control and uniformity",
  ],
  conclusion:
    "Vacuum tempering is essential for components that require both hardness and toughness for demanding applications.",
  industries: [
    "Tool and die manufacturing",
    "Automotive transmission components",
    "Aerospace structural parts",
    "Medical device components",
    "Industrial cutting tools",
    "Precision machinery parts",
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

export default function VacuumTemperingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ServiceTemplate data={vacuumTemperingData} />
      <Footer />
    </div>
  )
}