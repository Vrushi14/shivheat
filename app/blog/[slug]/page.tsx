import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Vacuum Hardening in India: Complete Guide for Manufacturers",
  description:
    "Complete guide to vacuum hardening in India. Learn process, benefits, industries, and how to choose the right provider.",
};

export default function VacuumHardeningGuide() {
  const tableOfContents = [
    { id: "introduction", title: "Introduction" },
    { id: "what-is-vacuum-hardening", title: "What is Vacuum Hardening?" },
    { id: "process-explained", title: "The Vacuum Hardening Process Explained" },
    { id: "industries-applications", title: "Industries Using Vacuum Hardening" },
    { id: "key-benefits", title: "Key Benefits of Vacuum Hardening" },
    { id: "choosing-provider", title: "Choosing the Right Service Provider" },
    { id: "faq", title: "Frequently Asked Questions" },
    { id: "conclusion", title: "Conclusion" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="bg-white py-16 px-6 lg:py-24">
        <article className="max-w-4xl mx-auto">

          {/* Blog Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0d1b2a] leading-tight mb-8">
            Vacuum Hardening in India: <span className="text-[#cc3f27] block">Complete Guide for Manufacturers</span>
          </h1>

          {/* Featured Image */}
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-2xl mb-12 border border-gray-100">
            <Image
              src="/vacuum.jpeg"
              alt="Vacuum Hardening Process"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Table of Contents */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 mb-16 shadow-sm">
            <h2 className="text-2xl font-bold text-[#0d1b2a] mb-6 uppercase tracking-tight border-b border-gray-200 pb-4">Table of Contents</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {tableOfContents.map((item) => (
                <li key={item.id} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#cc3f27]" />
                  <a
                    href={`#${item.id}`}
                    className="text-[#0d1b2a] hover:text-[#cc3f27] font-medium transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Content */}
          <div className="text-gray-700 leading-relaxed text-lg space-y-12 prose prose-lg max-w-none prose-headings:text-[#0d1b2a] prose-a:text-[#cc3f27] prose-strong:text-[#0d1b2a]">

            {/* Introduction */}
            <section id="introduction" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-6 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                Introduction
              </h2>

              <p>
                In the world of precision manufacturing, the difference between
                a component that lasts and one that fails under stress often
                comes down to one critical process: <strong><Link href="/services/vacuum-hardening">Vacuum Hardening</Link></strong>.
              </p>

              <p>
                For Indian manufacturers in aerospace, automotive, defense,
                and heavy engineering sectors, understanding and leveraging
                vacuum hardening technology can mean the difference between
                meeting international standards and falling short of customer
                expectations.
              </p>

              <p>
                This guide explains the vacuum hardening process, its benefits,
                and how manufacturers in India can use it to produce
                high-performance components.
              </p>
            </section>

            {/* What is Vacuum Hardening */}
            <section id="what-is-vacuum-hardening" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-6 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                What is Vacuum Hardening?
              </h2>

              <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">The Basics</h3>

              <p>
                Vacuum hardening is an advanced heat treatment process that
                improves hardness, wear resistance, and dimensional accuracy
                of steel components without oxidation or surface damage.
              </p>

              <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 my-8">
                <p className="font-bold text-[#0d1b2a] mb-4">During the process:</p>
                <ol className="list-decimal pl-6 space-y-3 font-medium text-gray-800">
                  <li>Components are placed in a vacuum chamber.</li>
                  <li>Temperature is raised to 800-1200°C depending on steel grade.</li>
                  <li>The vacuum environment prevents oxidation.</li>
                  <li>Components are cooled using pressurized inert gas.</li>
                  <li>The result is a stronger and more durable component.</li>
                </ol>
              </div>

              <p>
                The "vacuum" part is crucial. By removing air and oxygen from the treatment chamber, manufacturers eliminate the chemical reactions that normally cause surface degradation during conventional hardening—which can lose valuable material and reduce component lifespan.
              </p>
            </section>

            <section className="scroll-mt-32">
              <h3 className="text-2xl font-bold text-[#0d1b2a] mb-6">
                Vacuum Hardening vs Conventional Hardening
              </h3>

              <div className="overflow-x-auto shadow-sm rounded-xl border border-gray-200">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#0d1b2a] text-white">
                    <tr>
                      <th className="p-4 border-b border-gray-700 font-bold uppercase tracking-wider text-sm">Aspect</th>
                      <th className="p-4 border-b border-gray-700 font-bold uppercase tracking-wider text-sm">Vacuum Hardening</th>
                      <th className="p-4 border-b border-gray-700 font-bold uppercase tracking-wider text-sm">Conventional Hardening</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">Oxidation</td>
                      <td className="p-4 text-[#0d1b2a]">None - vacuum environment</td>
                      <td className="p-4 text-[#0d1b2a]">Surface scaling occurs</td>
                    </tr>

                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">Surface Quality</td>
                      <td className="p-4 text-[#0d1b2a]">Clean, no decarburization</td>
                      <td className="p-4 text-[#0d1b2a]">May require post-treatment</td>
                    </tr>

                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">Dimensional Accuracy</td>
                      <td className="p-4 text-[#0d1b2a]">±0.1mm precision</td>
                      <td className="p-4 text-[#0d1b2a]">Higher distortion</td>
                    </tr>

                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">Component Size Limit</td>
                      <td className="p-4 text-[#0d1b2a]">Can handle complex shapes</td>
                      <td className="p-4 text-[#0d1b2a]">Limited to simpler geometries</td>
                    </tr>

                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">Quality Consistency</td>
                      <td className="p-4 text-[#0d1b2a]">Highly repeatable</td>
                      <td className="p-4 text-[#0d1b2a]">More variable</td>
                    </tr>

                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">Cost</td>
                      <td className="p-4 text-[#0d1b2a]">Higher per unit</td>
                      <td className="p-4 text-[#0d1b2a]">Lower per unit</td>
                    </tr>

                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-[#0d1b2a] bg-gray-50/50">End-Use Quality</td>
                      <td className="p-4 text-[#0d1b2a]">Premium aerospace/defense grade</td>
                      <td className="p-4 text-[#0d1b2a]">Standard industrial grade</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm italic font-bold text-[#0d1b2a]">
                <strong>Key takeaway:</strong> Vacuum hardening costs more but delivers superior results for precision applications.
              </p>
            </section>

            {/* Process */}
            <section id="process-explained" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-8 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                The Vacuum Hardening Process Explained
              </h2>

              <div className="space-y-10">
                <div className="relative pl-8 border-l-2 border-gray-100">
                  <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-[#cc3f27] shadow-lg shadow-[#cc3f27]/30" />
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">
                    Step 1: Material Preparation
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Components are cleaned of contaminants.</li>
                    <li>Oxidation layers are removed.</li>
                    <li>Parts are loaded into the vacuum furnace.</li>
                    <li>The chamber vacuum is reduced to extremely low pressure.</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-gray-100">
                  <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-[#cc3f27] shadow-lg shadow-[#cc3f27]/30" />
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">
                    Step 2: Heating Phase
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Temperature increases gradually.</li>
                    <li>Thermocouples monitor heating precisely.</li>
                    <li>This prevents distortion or thermal shock.</li>
                    <li className="font-medium text-[#0d1b2a]">Steel grade determines target temperature:
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                        <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-100">
                          <span className="block text-xs uppercase text-gray-500 font-bold mb-1">Tool Steel</span>
                          <span className="text-[#cc3f27] font-bold">800-950°C</span>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-100">
                          <span className="block text-xs uppercase text-gray-500 font-bold mb-1">Alloy Steel</span>
                          <span className="text-[#cc3f27] font-bold">850-1100°C</span>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-100">
                          <span className="block text-xs uppercase text-gray-500 font-bold mb-1">Stainless</span>
                          <span className="text-[#cc3f27] font-bold">900-1050°C</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-gray-100">
                  <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-[#cc3f27] shadow-lg shadow-[#cc3f27]/30" />
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">
                    Step 3: Soaking Phase
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Component held at target temperature for specific time.</li>
                    <li>Allows heat to penetrate entire component depth.</li>
                    <li>Duration depends on component size and steel grade.</li>
                    <li><strong>Typical soak time:</strong> 15-45 minutes</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-gray-100">
                  <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-[#cc3f27] shadow-lg shadow-[#cc3f27]/30" />
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">
                    Step 4: Quenching Phase
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Nitrogen or argon gas pressurized and introduced.</li>
                    <li>Rapid cooling occurs.</li>
                    <li>Vacuum + inert gas = no oxidation during critical cooling</li>
                    <li>Cooling rate is crucial—too fast causes distortion, too slow reduces hardness</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-gray-100">
                  <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-[#cc3f27] shadow-lg shadow-[#cc3f27]/30" />
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">
                    Step 5: Tempering Phase
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Component reheated to lower temperature (200-650°C)</li>
                    <li>Reduces brittle hardness, improves toughness</li>
                    <li>Ensures component won't crack under real-world stress</li>
                    <li>Temperature selected based on required hardness vs. toughness balance</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-gray-100">
                  <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-[#cc3f27] shadow-lg shadow-[#cc3f27]/30" />
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">
                    Step 6: Cooling & Unloading
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Component cooled to room temperature</li>
                    <li>Removed from chamber</li>
                    <li>Ready for quality inspection and use</li>
                    <li className="font-bold text-green-600">Ready for quality inspection and use</li>
                  </ul>
                </div>
              </div>
            </section>


            <section id="temperature-control" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-6 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                Critical Temperature Control
              </h2>

              <p>
                The accuracy of temperature control is everything in vacuum hardening. Even a
                <strong> 5°C variation</strong> can significantly affect:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Final hardness (measured in HRC—Rockwell Hardness)</li>
                <li>Toughness and impact resistance</li>
                <li>Component lifespan</li>
                <li>Performance in critical applications</li>
              </ul>

              <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm my-8">
                <h4 className="text-xl font-bold mb-6 text-[#cc3f27]">Modern furnace technology uses:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex gap-3 text-[#0d1b2a]">
                      <div className="w-6 h-6 rounded-full bg-[#cc3f27]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#cc3f27] font-bold text-xs">01</span>
                      </div>
                      <p className="text-sm font-medium">Multiple thermocouples monitoring temperature</p>
                    </div>
                    <div className="flex gap-3 text-[#0d1b2a]">
                      <div className="w-6 h-6 rounded-full bg-[#cc3f27]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#cc3f27] font-bold text-xs">02</span>
                      </div>
                      <p className="text-sm font-medium">PLC systems ensuring ±2°C accuracy</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex gap-3 text-[#0d1b2a]">
                      <div className="w-6 h-6 rounded-full bg-[#cc3f27]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#cc3f27] font-bold text-xs">03</span>
                      </div>
                      <p className="text-sm font-medium">Continuous recording for quality traceability</p>
                    </div>
                    <div className="flex gap-3 text-[#0d1b2a]">
                      <div className="w-6 h-6 rounded-full bg-[#cc3f27]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#cc3f27] font-bold text-xs">04</span>
                      </div>
                      <p className="text-sm font-medium">Automatic adjustments during heating/cooling cycles</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Industries */}
            <section id="industries-applications" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-8 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                Industries & Applications Using Vacuum Hardening in India
              </h2>

              <div className="space-y-12">
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">Aerospace Industry</h3>
                  <p className="text-gray-600 mb-6">
                    Aircraft components operate under extreme stress, temperature variations,
                    and fatigue cycles. A single component failure can be catastrophic.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Components treated</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Turbine blades and discs</li>
                        <li>Landing gear components</li>
                        <li>Fasteners and rivets</li>
                        <li>Hydraulic actuator parts</li>
                        <li>Engine mounting brackets</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Requirements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Precise hardness (HRC 42–48)</li>
                        <li>Zero surface defects</li>
                        <li>AS9100 compliance</li>
                      </ul>
                    </div>
                  </div>
                  <p className="bg-[#cc3f27]/5 p-4 rounded-lg text-sm font-bold text-[#cc3f27] italic">
                    Benefit: Enhanced fatigue resistance means components last longer between maintenance.
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">2. Automotive Industry</h3>
                  <p className="text-gray-600 mb-6">
                    Modern vehicles demand components that withstand millions of duty cycles without failure.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Components treated</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Camshafts and crankshafts</li>
                        <li>Gears and transmission components</li>
                        <li>Axle shafts and steering components</li>
                        <li>Fasteners, bolts, and valve lifters</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Requirements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>High hardness (HRC 58-62)</li>
                        <li>Wear resistance & dimensional stability</li>
                        <li>IATF 16949 certification</li>
                      </ul>
                    </div>
                  </div>
                  <p className="bg-[#cc3f27]/5 p-4 rounded-lg text-sm font-bold text-[#cc3f27] italic">
                    Benefit: Improved wear resistance and fatigue life for critical engine and transmission parts.
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">3. Defense & Military</h3>
                  <p className="text-gray-600 mb-6">
                    Defense applications demand uncompromising reliability. Equipment must perform in extreme conditions.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Components treated</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Firearm parts and mechanisms</li>
                        <li>Armor and Artillery parts</li>
                        <li>Military vehicle components</li>
                        <li>Precision tool inserts & Munition bodies</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Requirements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Military-grade strength & reliability</li>
                        <li>Strict adherence to specifications</li>
                        <li>Full documentation and traceability</li>
                      </ul>
                    </div>
                  </div>
                  <p className="bg-[#cc3f27]/5 p-4 rounded-lg text-sm font-bold text-[#cc3f27] italic">
                    Benefit: Unmatched reliability and performance in the most demanding field environments.
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">4. Heavy Engineering</h3>
                  <p className="text-gray-600 mb-6">
                    Capacity for massive components (100+ kg) requiring high-temperature strength over a long operational life.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Components treated</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Turbine rotor components</li>
                        <li>Pump shafts and impellers</li>
                        <li>Compressor blades</li>
                        <li>Bearing races and sleeves</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Requirements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>High-temperature strength</li>
                        <li>Fatigue resistance (10+ year life)</li>
                        <li>ISO 9001 & ISO 14001 reliability</li>
                      </ul>
                    </div>
                  </div>
                  <p className="bg-[#cc3f27]/5 p-4 rounded-lg text-sm font-bold text-[#cc3f27] italic">
                    Benefit: Reliable performance for massive internal components under high-temperature stress.
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">5. Tools & Dies</h3>
                  <p className="text-gray-600 mb-6">
                    Extreme hardness and toughness required to prevent chipping during high-volume metal forging and cutting.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Components treated</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Metal cutting tools</li>
                        <li>Injection molding & Stamping dies</li>
                        <li>Forging dies and Precision gauges</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Requirements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Extreme hardness (HRC 62-65)</li>
                        <li>Toughness to prevent chipping</li>
                        <li>Dimensional batch accuracy</li>
                      </ul>
                    </div>
                  </div>
                  <p className="bg-[#cc3f27]/5 p-4 rounded-lg text-sm font-bold text-[#cc3f27] italic">
                    Benefit: Significant extension of tool life and reduced downtime in high-volume production.
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">6. Medical Devices</h3>
                  <p className="text-gray-600 mb-6">
                    Surgical and electronic components requiring extreme precision (±0.05mm) and biocompatible properties.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Components treated</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Surgical instrument blades</li>
                        <li>Precision springs & Connector pins</li>
                        <li>Electronic contact components</li>
                        <li>Implant components</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">Requirements</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Extreme precision (±0.05mm)</li>
                        <li>Corrosion resistance</li>
                        <li>ISO 13485 medical certification</li>
                      </ul>
                    </div>
                  </div>
                  <p className="bg-[#cc3f27]/5 p-4 rounded-lg text-sm font-bold text-[#cc3f27] italic">
                    Benefit: Ultra-precise, sterile-ready components that meet the highest surgical standards.
                  </p>
                </div>
              </div>
            </section>

            {/* Benefits */}
            <section id="key-benefits" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-8 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                Key Benefits
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "No Oxidation",
                    desc: "Vacuum prevents scale formation and material loss. Surface equals core hardness."
                  },
                  {
                    title: "Minimal Distortion",
                    desc: "Controlled cooling maintains tight tolerances (0.1mm typical warping)."
                  },
                  {
                    title: "Improved Properties",
                    desc: "Higher hardness, better toughness, and 2-3x longer component life."
                  },
                  {
                    title: "Complex Geometries",
                    desc: "Treat intricate shapes like internal channels without distortion."
                  },
                  {
                    title: "Environment Friendly",
                    desc: "No hazardous emissions or oil quenching required. ISO 14001 compliant."
                  }
                ].map((benefit, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-[#cc3f27] mb-2">{benefit.title}</h4>
                    <p className="text-sm text-gray-600">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="choosing-provider" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-8 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                How to Choose a Provider
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-[#0d1b2a] mb-3">1. ISO Certifications</h3>
                  <p className="text-sm">Look for: <strong>ISO 9001</strong>, <strong>AS9100D</strong>, and <strong>NADCAP</strong> accreditations.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-sm uppercase text-[#cc3f27] mb-3">What to ask about</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs font-bold text-gray-700">
                      <li>Equipment maintenance history</li>
                      <li>Temperature accuracy (±2°C)</li>
                      <li>Maximum size capacity</li>
                      <li>Backup furnace availability</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                    <h4 className="font-bold text-sm uppercase text-red-600 mb-3">Red Flags</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs font-bold text-red-800">
                      <li>Old, unrefurbished equipment</li>
                      <li>Vague technical specifications</li>
                      <li>Lack of maintenance logs</li>
                      <li>Single-furnace operations</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#0d1b2a] mb-1">Expertise</div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Metallurgist on staff</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#0d1b2a] mb-1">QC Systems</div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Full traceability</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#0d1b2a] mb-1">Efficiency</div>
                    <p className="text-xs text-gray-500 uppercase font-bold">5-7 day turnaround</p>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-32">
              <h2 className="text-3xl font-bold text-[#0d1b2a] mb-8 border-l-4 border-[#cc3f27] pl-5 uppercase tracking-tight">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6">
                {[
                  {
                    q: "How much does vacuum hardening cost?",
                    a: "Small components (<1kg) typical ₹200–500/piece. Volume pricing often ₹100–300/kg."
                  },
                  {
                    q: "How long does the process take?",
                    a: "Actual furnace time 2-12 hours. Standard turnaround 5-7 days."
                  },
                  {
                    q: "What steel grades can be treated?",
                    a: "Tool steels (D2, A2), Alloy steels (4140, 4340), Stainless (440C), and specialty alloys."
                  },
                  {
                    q: "Will my component distort?",
                    a: "Distortion is minimal (typically <0.1mm) but depends on section thickness and geometry."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-gray-50/50 p-6 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-[#0d1b2a] mb-2">Q: {item.q}</h4>
                    <p className="text-gray-600 text-sm">A: {item.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="conclusion" className="scroll-mt-32 pt-8">
              <div className="bg-gray-50 border border-gray-200 p-10 rounded-3xl shadow-sm relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold mb-6 text-[#0d1b2a] border-none uppercase tracking-tight">Conclusion</h2>
                  <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                    Vacuum hardening represents a significant technological advancement in heat treatment,
                    enabling Indian manufacturers to compete globally with precision components that meet the most stringent international standards.
                  </p>
                  <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                    Whether you're manufacturing aerospace components that must operate flawlessly at altitude,
                    automotive parts that need to survive millions of duty cycles, or defense equipment that must never fail,
                    vacuum hardening delivers the hardness, durability, and precision your components demand.
                  </p>
                  <p className="font-bold text-[#0d1b2a] mb-6">The investment in quality heat treatment pays dividends through:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-[#0d1b2a] font-medium">
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-[#cc3f27] flex-shrink-0" />
                      Extended component lifespan
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-[#cc3f27] flex-shrink-0" />
                      Reduced field failures and warranty costs
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-[#cc3f27] flex-shrink-0" />
                      Ability to serve premium market segments
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-[#cc3f27] flex-shrink-0" />
                      Competitive advantage over domestic competitors
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-[#cc3f27] flex-shrink-0" />
                      Access to international export markets
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Quoting Guide Section */}
            <section className="mt-16 bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="bg-[#0d1b2a] p-6 text-white text-center">
                <h2 className="text-2xl font-bold uppercase tracking-tight m-0">Getting Started: How to Request a Quote</h2>
              </div>

              <div className="p-8 lg:p-10">
                <h3 className="text-xl font-bold text-[#cc3f27] mb-8 text-center italic">3 Simple Steps to Precision Heat Treatment</h3>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Step 1 */}
                  <div className="relative p-6 bg-gray-50 rounded-2xl border border-gray-100 h-full">
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-[#cc3f27] text-white rounded-full flex items-center justify-center font-bold shadow-lg">01</div>
                    <h4 className="font-bold text-[#0d1b2a] text-lg mb-4 border-b border-gray-200 pb-2">Step 1: Contact Us</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span><strong>Phone:</strong> <a href="tel:+919274304223" className="hover:text-[#cc3f27] transition-colors">+91 9274304223</a></span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span><strong>Email:</strong> <a href="mailto:sales@shivheattech.com" className="hover:text-[#cc3f27] transition-colors">sales@shivheattech.com</a></span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span><strong>Website:</strong> <a href="https://www.shivheattech.com" className="hover:text-[#cc3f27] transition-colors">www.shivheattech.com</a></span>
                      </li>
                    </ul>
                  </div>

                  {/* Step 2 */}
                  <div className="relative p-6 bg-gray-50 rounded-2xl border border-gray-100 h-full">
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-[#cc3f27] text-white rounded-full flex items-center justify-center font-bold shadow-lg">02</div>
                    <h4 className="font-bold text-[#0d1b2a] text-lg mb-4 border-b border-gray-200 pb-2">Step 2: Provide Details</h4>
                    <ul className="space-y-2 text-sm">
                      {["Material type (steel grade)", "Dimensions and weight", "Target hardness (HRC)", "Quantity needed", "Timeline / Turnaround", "Special requirements"].map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#cc3f27] font-bold">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Step 3 */}
                  <div className="relative p-6 bg-gray-50 rounded-2xl border border-gray-100 h-full">
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-[#cc3f27] text-white rounded-full flex items-center justify-center font-bold shadow-lg">03</div>
                    <h4 className="font-bold text-[#0d1b2a] text-lg mb-4 border-b border-gray-200 pb-2">Step 3: Get Your Quote</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span>We'll confirm specifications</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span>Provide competitive pricing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span>Schedule treatment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#cc3f27] font-bold">•</span>
                        <span>Support throughout process</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Next Steps Section */}
            <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 mt-12">
              <h3 className="text-2xl font-bold text-[#0d1b2a] mb-8 uppercase tracking-tight">Next Steps</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link href="/quote" className="group flex flex-col p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#cc3f27] transition-all hover:shadow-md">
                  <span className="text-[#cc3f27] font-bold mb-1 group-hover:underline">Request a Free Quote</span>
                  <span className="text-sm text-gray-600 font-medium">Get custom pricing for your components</span>
                </Link>

                <Link href="/services" className="group flex flex-col p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#cc3f27] transition-all hover:shadow-md">
                  <span className="text-[#cc3f27] font-bold mb-1 group-hover:underline">Learn About Other Services</span>
                  <span className="text-sm text-gray-600 font-medium">Explore vacuum tempering, stress relieving, annealing</span>
                </Link>

                <Link href="/contact" className="group flex flex-col p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#cc3f27] transition-all hover:shadow-md">
                  <span className="text-[#cc3f27] font-bold mb-1 group-hover:underline">Schedule a Facility Tour</span>
                  <span className="text-sm text-gray-600 font-medium">See our state-of-the-art equipment in action</span>
                </Link>

                <Link
                  href="/pdf/Shivheattech.pdf"
                  download="Shivheattech.pdf"
                  className="group flex flex-col p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#cc3f27] transition-all hover:shadow-md"
                >
                  <span className="text-[#cc3f27] font-bold mb-1 group-hover:underline">Download Technical Guide</span>
                  <span className="text-sm text-gray-600 font-medium">Get detailed specifications and process documentation</span>
                </Link>
              </div>

              <div className="mt-10 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-4">Or speak with an expert</p>
                <a href="tel:+919274304223" className="text-2xl font-bold text-[#0d1b2a] hover:text-[#cc3f27] transition-colors">+91 927 430 4223</a>
              </div>
            </div>

          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
