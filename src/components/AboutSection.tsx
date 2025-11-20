import { Card } from "./ui/card";
import { CheckCircle2, Leaf, Eye } from "lucide-react";

export function AboutSection() {
  const values = [
    {
      icon: CheckCircle2,
      title: "Professional",
      description: "Tenaga ahli berpengalaman dengan standar kerja tertinggi"
    },
    {
      icon: Leaf,
      title: "Sustainable",
      description: "Pendekatan ramah lingkungan untuk setiap proyek"
    },
    {
      icon: Eye,
      title: "Detail Oriented",
      description: "Perhatian penuh pada setiap detail untuk hasil sempurna"
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[#0F3D2E] mb-6">
            About PT. Putra Java Sejahtera Landscape Division
          </h2>
          <p className="text-lg text-[#1C1C1C]/70 max-w-4xl mx-auto leading-relaxed">
            Kami adalah perusahaan landscaping profesional yang berfokus pada desain, pembangunan, dan perawatan ruang hijau untuk berbagai kategori, mulai dari perumahan, café & restoran, area komersial, hingga kawasan industri dan pabrik.
          </p>
        </div>

        {/* Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card 
                key={index}
                className="p-8 bg-white border-none shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#2A6F4E]/10 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-[#2A6F4E]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl text-[#0F3D2E] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[#1C1C1C]/60">
                    {value.description}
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
