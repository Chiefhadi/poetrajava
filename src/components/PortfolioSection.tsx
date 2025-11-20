import { Button } from "./ui/button";
import { FileText, Download } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function PortfolioSection() {
  return (
    <section className="py-24 px-6 bg-[#FAFAF7]">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-[#0F3D2E] mb-4">
            Project Portfolio
          </h2>
          <p className="text-lg text-[#1C1C1C]/70 max-w-2xl mx-auto">
            Lihat dokumentasi lengkap pekerjaan kami
          </p>
        </div>

        {/* PDF Mockup Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-[#2A6F4E]/10">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left side - Portfolio preview images */}
            <div className="grid grid-cols-2 gap-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759677956964-e1f8a791c956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0cm9waWNhbCUyMGdhcmRlbnxlbnwxfHx8fDE3NjM2NTczNTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Portfolio preview 1"
                className="w-full h-full object-cover"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1696100873900-a870b5d29e19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJkc2NhcGUlMjBwYXRpbyUyMGRlc2lnbnxlbnwxfHx8fDE3NjM2NTczNTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Portfolio preview 2"
                className="w-full h-full object-cover"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1657793623447-13f47cddfa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXJ0aWNhbCUyMGdhcmRlbiUyMHdhbGx8ZW58MXx8fHwxNzYzNjAwMDM2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Portfolio preview 3"
                className="w-full h-full object-cover"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1680034733365-ad7263988417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwbGFuZHNjYXBlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MzY1NzM2MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Portfolio preview 4"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right side - Download section */}
            <div className="flex flex-col justify-center p-12 bg-gradient-to-br from-[#0F3D2E] to-[#2A6F4E]">
              <div className="w-20 h-20 rounded-2xl bg-[#0E72B5]/20 flex items-center justify-center mb-6">
                <FileText className="w-10 h-10 text-[#0E72B5]" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl text-[#FAFAF7] mb-4">
                Company Portfolio
              </h3>
              <p className="text-[#FAFAF7]/80 mb-8 leading-relaxed">
                Unduh katalog lengkap proyek kami yang mencakup berbagai kategori landscaping dari residential hingga industrial.
              </p>
              <Button 
                size="lg"
                className="bg-[#0E72B5] hover:bg-[#0E72B5]/90 text-white w-full shadow-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Portfolio (PDF)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
