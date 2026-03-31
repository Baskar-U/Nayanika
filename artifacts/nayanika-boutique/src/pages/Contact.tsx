import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-semibold mb-4 font-serif"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70 max-w-2xl mx-auto text-lg"
          >
            Whether you have a question about an outfit, need sizing advice, or want to book an appointment, we'd love to hear from you.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/3 space-y-8"
          >
            <div className="bg-white p-8 rounded-3xl elegant-shadow h-full">
              <h3 className="text-2xl font-serif mb-8 text-foreground">Boutique Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center shrink-0 text-secondary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Visit Us</h4>
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      123 Boutique Lane, <br />
                      Colaba, Mumbai, <br />
                      Maharashtra 400001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center shrink-0 text-secondary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Call Us</h4>
                    <p className="text-foreground/70 text-sm">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center shrink-0 text-secondary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Email Us</h4>
                    <p className="text-foreground/70 text-sm">hello@nayanikaboutique.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center shrink-0 text-secondary">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Store Hours</h4>
                    <p className="text-foreground/70 text-sm">Mon - Sat: 10:30 AM - 8:00 PM</p>
                    <p className="text-foreground/70 text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-border">
                <Button asChild className="w-full rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center gap-2 h-12">
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Contact Form & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-2/3 flex flex-col gap-8"
          >
            <div className="bg-white p-8 md:p-10 rounded-3xl elegant-shadow">
              <h3 className="text-2xl font-serif mb-6 text-foreground">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Name</label>
                    <input 
                      required name="name" value={formData.name} onChange={handleChange} 
                      className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Phone (Optional)</label>
                    <input 
                      name="phone" value={formData.phone} onChange={handleChange} 
                      className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/80">Email</label>
                  <input 
                    required type="email" name="email" value={formData.email} onChange={handleChange} 
                    className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/80">Message</label>
                  <textarea 
                    required name="message" value={formData.message} onChange={handleChange} rows={5}
                    className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background resize-none" 
                  />
                </div>

                <Button type="submit" size="lg" disabled={isSent} className="rounded-full bg-foreground text-white hover:bg-foreground/90 px-8 h-12 min-w-[160px]">
                  {isSent ? "Message Sent!" : <><Send className="w-4 h-4 mr-2" /> Send Message</>}
                </Button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-primary/20 rounded-3xl overflow-hidden relative border border-border flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] opacity-30 mix-blend-overlay"></div>
              <div className="text-center z-10 p-4 bg-white/80 backdrop-blur-sm rounded-xl">
                <MapPin className="w-8 h-8 text-secondary mx-auto mb-2" />
                <p className="font-medium">Interactive Map View</p>
                <p className="text-xs text-foreground/60">Colaba, Mumbai</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
