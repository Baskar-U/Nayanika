import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Heart, ChevronDown } from "lucide-react";
import { products, testimonials, galleryImages } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const stats = [
  { value: "1200+", label: "Happy Clients" },
  { value: "5000+", label: "Outfits Crafted" },
  { value: "12", label: "Years of Magic" },
  { value: "100%", label: "Custom Made" },
];

export function Home() {
  const featuredProducts = products.slice(0, 4);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col overflow-hidden"
      >
        {/* Full-bleed background image with parallax */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 z-0 scale-105"
        >
          <img
            src="/images/hero-fashion.png"
            alt="Nayanika – Luxury Indian Fashion"
            className="w-full h-full object-cover object-[100%_20%]"
          />
        </motion.div>

        {/* Gradient overlays — solid left column for text, clears sharply so face is vivid */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(to right, #FFFDF9 0%, #FFFDF9 35%, rgba(255,253,249,0.55) 52%, transparent 68%)",
          }}
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#FFFDF9]/70 via-transparent to-transparent" />

        {/* Main hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 flex-1 flex items-center"
        >
          <div className="container mx-auto px-8 md:px-16 xl:px-24 pt-36 pb-16">
            <div className="max-w-2xl">
              {/* Label pill */}
              <motion.div
                variants={fadeUp}
                custom={0}
                initial="hidden"
                animate="show"
                className="mb-8"
              >
                <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/80 backdrop-blur-sm border border-[#E8B4B8]/50 text-[#B07A7E] text-xs tracking-[0.18em] uppercase font-semibold shadow-sm">
                  <img
                    src="/images/nayanika-logo-mark.png"
                    alt=""
                    className="w-4 h-4 object-contain"
                  />
                  Luxury Indian Fashion
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                custom={1}
                initial="hidden"
                animate="show"
                className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-serif font-semibold leading-[1.02] text-[#2C2020] mb-8"
              >
                Elegance
                <br />
                <span className="italic text-[#C9888D] relative inline-block">
                  in Every
                  <svg
                    className="absolute -bottom-3 left-0 w-full"
                    height="10"
                    viewBox="0 0 400 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 8C70 2 140 1 200 4C260 7 330 8 398 4"
                      stroke="#E8B4B8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <br />
                Stitch
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={fadeUp}
                custom={2}
                initial="hidden"
                animate="show"
                className="text-base md:text-xl text-[#3D2B2B]/70 mb-12 leading-relaxed max-w-md font-light"
              >
                Custom designed ethnic &amp; bridal wear, crafted just for you.
                Step into a world of whispered elegance and heirloom-quality
                pieces.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeUp}
                custom={3}
                initial="hidden"
                animate="show"
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-10 py-7 text-base bg-[#C9888D] hover:bg-[#b87378] text-white font-semibold tracking-wide shadow-[0_12px_40px_rgba(201,136,141,0.45)] hover:shadow-[0_12px_30px_rgba(201,136,141,0.55)] transition-all duration-300 border-0"
                  data-testid="button-explore-collection"
                >
                  <Link href="/collections">
                    Explore Collection
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-10 py-7 text-base border-2 border-[#C9888D]/50 text-[#9A5C60] hover:bg-white hover:border-[#C9888D] font-semibold tracking-wide transition-all duration-300 bg-white/60 backdrop-blur-sm"
                  data-testid="button-book-consultation"
                >
                  <Link href="/custom-design">Book Consultation</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Floating badge — new arrivals (pinned bottom-right of hero) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6, type: "spring" }}
          className="absolute bottom-28 right-8 md:right-16 z-20 bg-white/90 backdrop-blur-md rounded-2xl px-5 py-4 shadow-2xl border border-[#F8E8E8] hidden md:block"
        >
          <p className="text-[10px] uppercase tracking-widest text-[#B07A7E] font-semibold">
            New Arrivals
          </p>
          <p className="text-sm font-serif font-semibold text-[#333333] mt-0.5">
            Bridal Collection 2026 ✦
          </p>
        </motion.div>

        {/* Stats strip — bottom of hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="relative z-10 bg-white/80 backdrop-blur-md border-t border-[#F8E8E8]"
        >
          <div className="container mx-auto px-5 md:px-10">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#F8E8E8]">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center py-5 md:py-6 px-4"
                >
                  <span className="text-2xl md:text-3xl font-serif font-semibold text-[#E8B4B8]">
                    {stat.value}
                  </span>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.12em] text-[#333333]/50 font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#E8B4B8]/70 hidden md:flex pointer-events-none"
        >
          <span className="text-[9px] uppercase tracking-[0.2em] font-medium">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#E8B4B8] font-semibold mb-3">
              Our Collections
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#333333]">
              Discover the Magic
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Bridal Wear",
                desc: "Heirloom pieces for your forever moment",
                image: "/images/bridal-lehenga.png",
                link: "/collections?category=Bridal Wear",
              },
              {
                title: "Silk Sarees",
                desc: "Timeless drapes woven with artistry",
                image: "/images/saree-kanjivaram.png",
                link: "/collections?category=Sarees",
              },
              {
                title: "Designer Blouses",
                desc: "Custom-crafted to complete the look",
                image: "/images/blouse-mirror.png",
                link: "/collections?category=Designer Blouses",
              },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Link
                  href={cat.link}
                  className="group relative rounded-3xl overflow-hidden aspect-[4/5] block"
                  data-testid={`card-category-${i}`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-serif font-medium text-white mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-3 font-light">
                      {cat.desc}
                    </p>
                    <div className="flex items-center text-[#E8B4B8] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Shop Now <ArrowRight className="w-4 h-4 ml-1.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-24 bg-[#FFFDF9]">
        <div className="container mx-auto px-5 md:px-10">
          <div className="flex justify-between items-end mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#E8B4B8] font-semibold mb-2">
                Just Arrived
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#333333]">
                Featured Creations
              </h2>
            </motion.div>
            <Link
              href="/collections"
              className="hidden md:flex items-center gap-1 text-sm text-[#E8B4B8] font-medium hover:text-[#B07A7E] transition-colors"
              data-testid="link-view-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <ProductCard product={product} index={i} />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#E8B4B8]/50 text-[#B07A7E]"
            >
              <Link href="/collections">View All Collections</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row items-center gap-14 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full md:w-1/2 relative"
            >
              <div className="aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border-8 border-[#F8E8E8] relative z-10 shadow-xl">
                <img
                  src="/images/about-designer.png"
                  alt="Nayanika Designer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-52 h-52 bg-[#E8B4B8]/15 rounded-full z-0 blur-3xl" />
              <div className="absolute -top-8 -left-8 w-40 h-40 bg-[#F3E8FF]/40 rounded-full z-0 blur-2xl" />
              {/* floating card */}
              <div className="absolute bottom-10 -right-6 bg-white rounded-2xl shadow-lg px-5 py-4 z-20 hidden md:block border border-[#F8E8E8]">
                <p className="text-2xl font-serif font-semibold text-[#E8B4B8]">
                  12+
                </p>
                <p className="text-xs text-[#333333]/60 uppercase tracking-wider mt-0.5">
                  Years of Craft
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full md:w-1/2"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#E8B4B8] font-semibold mb-4">
                Our Story
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#333333] mb-6 leading-tight">
                Crafted with Love,
                <br />
                Tailored for You.
              </h2>
              <p className="text-[#333333]/65 text-base leading-relaxed mb-5 font-light">
                At Nayanika, we believe that every woman deserves to feel
                magical. Our boutique is a sunlit haven where dreams take the
                shape of silk, zari, and meticulous hand-embroidery.
              </p>
              <p className="text-[#333333]/65 text-base leading-relaxed mb-8 font-light">
                We don't just sell clothes — we create heirlooms. From choosing
                the softest fabrics to the final fitting, every step is a
                celebration of your unique beauty.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "Custom-Crafted",
                  "Premium Fabrics",
                  "Personal Consultation",
                  "Pan India Delivery",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-[#F8E8E8] text-[#B07A7E] text-xs font-semibold tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Button
                asChild
                className="rounded-full bg-[#333333] text-white hover:bg-[#333333]/90 px-7"
                data-testid="button-our-story"
              >
                <Link href="/about">Read Our Story</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-[#F8E8E8]/40 overflow-hidden">
        <div className="container mx-auto px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#E8B4B8] font-semibold mb-3">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#333333]">
              Words of Love
            </h2>
          </motion.div>

          <div className="flex overflow-x-auto pb-6 snap-x snap-mandatory gap-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="min-w-[280px] md:min-w-[360px] bg-white p-8 rounded-3xl shadow-[0_4px_24px_rgba(232,180,184,0.12)] snap-center flex-shrink-0 border border-[#F8E8E8]"
                data-testid={`card-testimonial-${t.id}`}
              >
                <div className="flex mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-[#E8B4B8] text-[#E8B4B8]"
                    />
                  ))}
                </div>
                <p className="text-[#333333]/70 italic leading-relaxed mb-6 text-sm">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#F8E8E8] flex items-center justify-center text-[#E8B4B8] font-semibold text-sm">
                    {t.author.charAt(0)}
                  </div>
                  <p className="font-semibold text-sm text-[#333333]">
                    {t.author}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-5 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-8"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#E8B4B8] font-semibold mb-1">
                Follow The Magic
              </p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#333333]">
                @nayanikaboutique
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm text-[#E8B4B8] font-medium hover:text-[#B07A7E] transition-colors flex items-center gap-1"
              data-testid="link-view-gallery"
            >
              View Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.slice(0, 4).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="aspect-square rounded-2xl overflow-hidden group cursor-pointer relative"
                data-testid={`img-gallery-strip-${i}`}
              >
                <img
                  src={img}
                  alt="Gallery"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Heart className="w-7 h-7 text-white drop-shadow" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
