import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <div className="min-h-screen bg-background">
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-semibold mb-6 font-serif"
            >
              The Story of Nayanika
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-foreground/70 text-lg leading-relaxed"
            >
              Born from a love for traditional Indian textiles and modern silhouettes, Nayanika is more than a boutique—it's a celebration of artistry and feminine grace.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Image & Text block */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative p-4">
                <div className="absolute inset-0 bg-primary/20 rounded-t-full transform -rotate-3 z-0" />
                <img 
                  src="/images/hero-bg.png" 
                  alt="Nayanika Atelier" 
                  className="w-full h-auto rounded-t-full rounded-b-2xl object-cover relative z-10 shadow-xl"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">A Heritage of Craftsmanship</h2>
              <p className="text-foreground/70 leading-relaxed font-light text-lg">
                Every thread tells a story. At Nayanika, we traverse the country to source the finest pure silks from Kanchipuram, delicate weaves from Chanderi, and rich zari from Banaras. 
              </p>
              <p className="text-foreground/70 leading-relaxed font-light text-lg">
                Our master artisans employ age-old techniques passed down through generations—zardozi, aari, and mirror work—infusing them with contemporary design sensibilities. The result is a garment that feels both timeless and exceptionally modern.
              </p>
              <p className="text-foreground/70 leading-relaxed font-light text-lg italic border-l-4 border-secondary pl-6 py-2 mt-6">
                "We don't believe in fast fashion. We believe in pieces that you pass down to your daughters. We believe in magic."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Designer */}
      <section className="py-24 bg-primary/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 space-y-6 lg:pr-10">
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">Meet the Designer</h2>
              <p className="text-foreground/70 leading-relaxed font-light text-lg">
                Founded by Maya, a textile purist and design visionary, Nayanika was born out of a small studio in Mumbai. Maya's vision was simple: to create a space where women could experience the luxury of custom tailoring without the intimidation of high-fashion houses.
              </p>
              <p className="text-foreground/70 leading-relaxed font-light text-lg">
                Her approach is deeply personal. She believes that a beautifully crafted garment has the power to change how a woman feels about herself. 
              </p>
              <div className="pt-6">
                <Button asChild size="lg" className="rounded-full bg-secondary hover:bg-secondary/90 text-white">
                  <Link href="/custom-design">Book a Consultation with Maya</Link>
                </Button>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="/images/about-designer.png" 
                  alt="Maya, Head Designer" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-16">Our Philosophy</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center mx-auto text-secondary mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <h3 className="text-xl font-medium">Uncompromising Quality</h3>
              <p className="text-foreground/60 font-light">We use only pure, authentic fabrics sourced directly from regional weavers. No synthetic substitutes.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center mx-auto text-secondary mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <h3 className="text-xl font-medium">Ethical Craftsmanship</h3>
              <p className="text-foreground/60 font-light">Our artisans are the heart of Nayanika. We ensure fair wages and safe, inspiring working conditions.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center mx-auto text-secondary mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <h3 className="text-xl font-medium">Personal Connection</h3>
              <p className="text-foreground/60 font-light">Every client is family. We listen, we suggest, and we craft exactly what makes you feel radiant.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
