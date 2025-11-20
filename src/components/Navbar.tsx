import { useState } from "react";
import { Button } from "./ui/button";
import { Leaf, Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF7]/95 backdrop-blur-md border-b border-[#0F3D2E]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0E72B5] flex items-center justify-center">
              <Leaf className="w-6 h-6 text-[#FAFAF7]" strokeWidth={2} />
            </div>
            <div className="hidden md:block">
              <p className="text-[#0F3D2E]">PT. Putra Java Sejahtera</p>
              <p className="text-xs text-[#2A6F4E]">Landscape Division</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[#1C1C1C] hover:text-[#0E72B5] transition-colors"
              >
                {item.name}
              </a>
            ))}
            <Button 
              size="sm"
              className="bg-[#0E72B5] hover:bg-[#0E72B5]/90 text-white"
            >
              Hubungi Kami
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#0F3D2E]"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[#0F3D2E]/10">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[#1C1C1C] hover:text-[#0E72B5] transition-colors px-2"
                >
                  {item.name}
                </a>
              ))}
              <Button 
                size="sm"
                className="bg-[#0E72B5] hover:bg-[#0E72B5]/90 text-white w-full"
              >
                Hubungi Kami
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
