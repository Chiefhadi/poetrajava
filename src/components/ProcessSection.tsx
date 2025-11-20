import { MessageSquare, Palette, Hammer, CheckCircle } from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      icon: MessageSquare,
      number: "01",
      title: "Konsultasi",
      description: "Diskusi kebutuhan dan visi Anda bersama tim ahli kami"
    },
    {
      icon: Palette,
      number: "02",
      title: "Desain",
      description: "Pembuatan konsep dan visualisasi 3D sesuai preferensi"
    },
    {
      icon: Hammer,
      number: "03",
      title: "Eksekusi",
      description: "Pelaksanaan proyek dengan standar kualitas tertinggi"
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Finishing & Maintenance",
      description: "Penyelesaian akhir dan panduan perawatan berkala"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl text-[#0F3D2E] mb-4">
            Our Process
          </h2>
          <p className="text-lg text-[#1C1C1C]/70 max-w-2xl mx-auto">
            A streamlined approach from concept to completion
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line - Hidden on mobile */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2A6F4E] via-[#0E72B5] to-[#2A6F4E]"></div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="flex flex-col items-center text-center">
                    {/* Icon Circle */}
                    <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-[#0F3D2E] to-[#2A6F4E] flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="w-9 h-9 text-[#FAFAF7]" strokeWidth={1.5} />
                    </div>

                    {/* Step Number */}
                    <div className="text-6xl text-[#0E72B5]/10 mb-2">
                      {step.number}
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl text-[#0F3D2E] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#1C1C1C]/60 leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
