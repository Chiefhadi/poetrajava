import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { MessageCircle, Mail, MapPin, Phone } from "lucide-react";

export function ContactSection() {
  const contactInfo = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+62 851-7989-0243",
      action: "Chat Now"
    },
    {
      icon: Mail,
      title: "Email",
      value: "putrajavasejahtera@gmail.com",
      action: "Send Email"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+62 851-7989-0243",
      action: "Call Us"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Cilegon, Banten, Indonesia",
      action: "Get Directions"
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[#0F3D2E] mb-4">
            Hubungi Kami
          </h2>
          <p className="text-lg text-[#1C1C1C]/70 max-w-2xl mx-auto">
            Siap mewujudkan ruang hijau impian Anda? Mari berdiskusi.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Cards */}
          <div className="space-y-6">
            {contactInfo.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 bg-white border-none shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0E72B5]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#0E72B5]" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm text-[#1C1C1C]/60 mb-1">{contact.title}</p>
                        <p className="text-lg text-[#0F3D2E]">{contact.value}</p>
                      </div>
                    </div>
                    <Button 
                      variant="ghost"
                      className="text-[#2A6F4E] hover:text-[#0F3D2E] hover:bg-[#2A6F4E]/10"
                    >
                      {contact.action}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Right - Map Placeholder */}
          <Card className="p-0 bg-white border-none shadow-sm overflow-hidden h-full min-h-[400px]">
            <div className="w-full h-full relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d29388.463433556557!2d106.07236947172802!3d-6.041008772235276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x2e418d2f062aad53%3A0x2069c0e09dfc5be4!2sIntan%20flowers!3m2!1d-6.0425996!2d106.0934882!4m5!1s0x2e418d2f062aad53%3A0x2069c0e09dfc5be4!2sJl.%20Serang-Cilegon%20No.11%2C%20Wanayasa%2C%20Kec.%20Kramatwatu%2C%20Kabupaten%20Serang%2C%20Banten%2042616!3m2!1d-6.0425996!2d106.0934882!5e0!3m2!1sid!2sid!4v1763659179748!5m2!1sid!2sid"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}