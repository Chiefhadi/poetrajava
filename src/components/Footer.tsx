import { Leaf } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-[#0F3D2E] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Tagline */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#0E72B5] flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#FAFAF7]" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[#FAFAF7]">PT. Putra Java Sejahtera</p>
                <p className="text-sm text-[#FAFAF7]/60">Landscape Division</p>
              </div>
            </div>
            <p className="text-[#FAFAF7]/70 text-sm italic">
              Growing Spaces to Perfection.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[#FAFAF7] mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    className="text-[#FAFAF7]/70 hover:text-[#0E72B5] transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#FAFAF7] mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-[#FAFAF7]/70">
              <li>+62 812-3456-7890</li>
              <li>landscape@putrajava.com</li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2A6F4E]/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#FAFAF7]/50 text-sm">
              © {currentYear} PT. Putra Java Sejahtera. All rights reserved.
            </p>
            <p className="text-[#FAFAF7]/50 text-sm">
              Professional Landscape Solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
