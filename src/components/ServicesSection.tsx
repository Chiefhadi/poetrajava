import { Card } from "./ui/card";
import { Compass, TreePine, Hammer, Building2 } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      icon: Compass,
      title: "Landscape Design & Planning",
      description: "Concepting, site analysis, 3D design",
      features: ["Site Analysis", "3D Visualization", "Master Planning"]
    },
    {
      icon: TreePine,
      title: "Softscape Solutions",
      description: "Planting, tropical garden, grass installation, vertical garden",
      features: ["Tropical Gardens", "Vertical Gardens", "Grass Installation"]
    },
    {
      icon: Hammer,
      title: "Hardscape Construction",
      description: "Pathways, stones, ponds, seating areas, outdoor features",
      features: ["Pathways & Stones", "Water Features", "Outdoor Seating"]
    },
    {
      icon: Building2,
      title: "Industrial & Commercial Landscaping",
      description: "Large-scale green areas, factory landscaping, office exterior design",
      features: ["Factory Landscaping", "Office Exterior", "Large-Scale Projects"]
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[#0F3D2E] mb-4">
            Our Services
          </h2>
          <p className="text-lg text-[#1C1C1C]/70 max-w-2xl mx-auto">
            Comprehensive landscaping solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className="p-10 bg-[#FAFAF7] border-none hover:shadow-lg transition-all group"
              >
                <div className="flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-[#0E72B5]/10 flex items-center justify-center mb-6 group-hover:bg-[#0E72B5]/20 transition-colors">
                    <Icon className="w-7 h-7 text-[#0E72B5]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl text-[#0F3D2E] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[#1C1C1C]/60 mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {service.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 bg-white text-[#2A6F4E] rounded-full text-sm border border-[#2A6F4E]/20"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
