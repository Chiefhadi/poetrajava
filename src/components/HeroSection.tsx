import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1761024300172-2ce670bf1531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsYW5kc2NhcGUlMjBnYXJkZW58ZW58MXx8fHwxNzYzNjU3MzU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury landscape garden"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F3D2E]/80 via-[#0F3D2E]/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl text-[#FAFAF7] mb-4 tracking-tight">
          PT. Putra Java Sejahtera
        </h1>
        <p className="text-2xl md:text-3xl text-[#FAFAF7]/90 mb-6 tracking-wide">
          Growing Spaces to Perfection.
        </p>
        <p className="text-lg md:text-xl text-[#FAFAF7]/80 mb-12 max-w-3xl">
          Professional landscaping solutions for homes, cafés, commercial spaces, and industrial areas.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            size="lg"
            className="bg-[#0E72B5] hover:bg-[#0E72B5]/90 text-white px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            Hubungi Kami
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-2 border-[#FAFAF7] text-[#FAFAF7] hover:bg-[#FAFAF7] hover:text-[#0F3D2E] px-8 py-6 bg-transparent shadow-lg hover:shadow-xl transition-all"
          >
            Konsultasi Gratis
          </Button>
        </div>
      </div>
    </section>
  );
}
