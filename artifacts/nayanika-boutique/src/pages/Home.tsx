import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, Heart } from "lucide-react";
import { products, testimonials, galleryImages } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Nayanika Boutique Interior" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/50 text-foreground/80 text-sm tracking-widest uppercase mb-6">
                Luxury Indian Fashion
              </span>
              <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-6 text-foreground font-serif">
                Elegance in <br/><span className="text-secondary italic">Every Stitch</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed font-light">
                Custom designed ethnic and bridal wear, crafted just for you. Step into a world of whispered elegance and heirloom-quality pieces.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 font-medium">
                  <Link href="/collections">Explore Collection</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8 bg-white/50 backdrop-blur-sm border-secondary/20 hover:bg-white/80">
                  <Link href="/custom-design">Book Consultation</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Discover the Magic</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">Explore our carefully curated categories designed to make you feel beautiful on every occasion.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Bridal Wear", image: "/images/bridal-lehenga.png", link: "/collections?category=Bridal Wear" },
              { title: "Silk Sarees", image: "/images/saree-kanjivaram.png", link: "/collections?category=Sarees" },
              { title: "Designer Blouses", image: "/images/blouse-mirror.png", link: "/collections?category=Designer Blouses" },
            ].map((cat, i) => (
              <Link key={i} href={cat.link} className="group relative rounded-2xl overflow-hidden aspect-[4/5] block">
                <img src={cat.image} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-medium text-white mb-2">{cat.title}</h3>
                  <div className="flex items-center text-white/90 text-sm group-hover:text-secondary transition-colors">
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-primary/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">Featured Additions</h2>
              <p className="text-foreground/60">Our latest handcrafted masterpieces.</p>
            </div>
            <Link href="/collections" className="hidden md:flex items-center text-secondary font-medium hover:text-foreground transition-colors">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/collections">View All Collections</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-8 border-white elegant-shadow relative z-10">
                <img src="/images/about-designer.png" alt="Nayanika Designer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary/20 rounded-full z-0 blur-2xl"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/40 rounded-full z-0 blur-xl"></div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">Crafted with Love,<br/>Tailored for You.</h2>
              <p className="text-foreground/70 text-lg leading-relaxed mb-6 font-light">
                At Nayanika, we believe that every woman deserves to feel magical. Our boutique is a sunlit haven where dreams take the shape of silk, zari, and meticulous hand-embroidery.
              </p>
              <p className="text-foreground/70 text-lg leading-relaxed mb-8 font-light">
                We don't just sell clothes; we create heirlooms. From choosing the softest fabrics to the final fitting, every step is a celebration of your unique beauty.
              </p>
              <Button asChild className="rounded-full bg-foreground text-white hover:bg-foreground/90">
                <Link href="/about">Read Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary/20 overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Words of Love</h2>
            <p className="text-foreground/60">What our beautiful clients say.</p>
          </div>
          
          <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="min-w-[300px] md:min-w-[400px] bg-white p-8 rounded-2xl elegant-shadow snap-center flex-shrink-0">
                <div className="flex mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-secondary text-secondary" />)}
                </div>
                <p className="text-foreground/80 italic mb-6 leading-relaxed">"{t.quote}"</p>
                <p className="font-medium text-sm text-foreground">{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Strip */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-2">Follow The Magic</h2>
            <p className="text-foreground/60 text-sm">@nayanikaboutique</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.slice(0, 4).map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden group cursor-pointer relative">
                <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
