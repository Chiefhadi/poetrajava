import { Card } from "./ui/card";
import { Award, Package, Users, Sparkles } from "lucide-react";

export function WhyChooseUsSection() {
  const highlights = [
    {
      icon: Award,
      title: "Pengalaman Profesional",
      description: "lebih dari 20 tahun dalam industri landscaping dengan portofolio proyek yang beragam"
    },
    {
      icon: Package,
      title: "Material Berkualitas",
      description: "Hanya menggunakan material terpilih dan berkualitas tinggi untuk hasil yang tahan lama"
    },
    {
      icon: Users,
      title: "Tim Ahli & Terlatih",
      description: "Didukung oleh tim profesional yang terlatih dan bersertifikat di bidangnya"
    },
    {
      icon: Sparkles,
      title: "Hasil Rapi & Estetis",
      description: "Komitmen pada detail dan estetika untuk menciptakan ruang yang indah dan fungsional"
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0F3D2E]">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[#FAFAF7] mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-[#FAFAF7]/80 max-w-2xl mx-auto">
            Excellence in every aspect of our service
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <Card 
                key={index}
                className="p-8 bg-[#2A6F4E]/20 border-[#2A6F4E]/30 backdrop-blur-sm hover:bg-[#2A6F4E]/30 transition-all"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#0E72B5]/20 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-[#0E72B5]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl text-[#FAFAF7] mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-[#FAFAF7]/70 text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
