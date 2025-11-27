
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
      question: "What is the main purpose of vacuum tempering?",
      answer:
        "Vacuum tempering is primarily used to reduce brittleness and relieve internal stresses in hardened parts while preserving their surface integrity. It improves the overall toughness of the component.",
    },
    {
      question: "How is vacuum tempering different from conventional tempering?",
      answer:
        "Unlike conventional tempering, vacuum tempering is carried out in a controlled vacuum environment, which prevents oxidation, scaling, or discoloration. This ensures a clean, high-quality finish on precision parts.",
    },
    {
      question: "What materials can be vacuum tempered?",
      answer:
        "Please referred for better understanding of grades we process. Typically, tool steels, high-speed steels, stainless steels, and aerospace alloys are best suited for vacuum tempering.",
    },
    {
      question: "Can I temper my parts after vacuum hardening?",
      answer:
        "Absolutely. Vacuum tempering is a essential process to vacuum hardening. It refines hardness levels and enhances ductility for better performance.",
    },
    {
      question: "How long does vacuum tempering take?",
      answer:
        "The duration depends on the material, size, and required tempering temperature.",
    },
    {
      question: "Will the part change dimensions after tempering?",
      answer:
        "Minimal dimensional change occurs, but vacuum tempering is known for its excellent dimensional stability, especially when compared to air or oil tempering.",
    },
    {
      question: "Is vacuum tempering suitable for high-precision parts?",
      answer:
        "Yes, it is ideal for tight tolerance components such as gears, cutting tools, and aerospace parts, where surface finish and structural integrity are critical.",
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