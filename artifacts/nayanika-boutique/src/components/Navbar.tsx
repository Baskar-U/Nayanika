import React from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Heart, Menu, X, Package } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const { cartCount, orders } = useShop();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isHome = location === "/";

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "Custom Design", path: "/custom-design" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const scrolled = isScrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-[0_2px_20px_rgba(232,180,184,0.15)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 -ml-2 text-foreground/70 hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="button-mobile-menu"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 z-10 group" data-testid="link-logo">
            <img
              src="/images/nayanika-logo-mark.png"
              alt="Nayanika Logo"
              className="w-8 h-8 md:w-9 md:h-9 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className={`text-xl md:text-2xl font-semibold tracking-wide font-serif transition-colors duration-300 ${scrolled ? "text-foreground" : "text-foreground"}`}>
              Nayanika
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-[11px] tracking-[0.12em] uppercase font-medium transition-all duration-200 relative group ${
                  location === link.path
                    ? "text-[#E8B4B8]"
                    : scrolled ? "text-foreground/70 hover:text-foreground" : "text-foreground/80 hover:text-foreground"
                }`}
                data-testid={`link-nav-${link.name.toLowerCase().replace(" ", "-")}`}
              >
                {link.name}
                <span className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-[#E8B4B8] transition-all duration-300 ${
                  location === link.path ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* My Orders — desktop */}
            <Link
              href="/my-orders"
              className={`hidden md:flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase font-semibold px-3.5 py-2 rounded-full border transition-all duration-200 group ${
                location === "/my-orders"
                  ? "bg-[#E8B4B8] text-white border-[#E8B4B8]"
                  : "border-[#E8B4B8]/60 text-foreground/70 hover:bg-[#E8B4B8]/10 hover:border-[#E8B4B8] hover:text-foreground"
              }`}
              data-testid="link-my-orders"
            >
              <Package className="w-3.5 h-3.5" />
              <span>My Orders</span>
              {orders.length > 0 && (
                <span className="bg-[#E8B4B8] text-white text-[9px] min-w-[16px] h-4 rounded-full flex items-center justify-center font-bold px-1 -mr-0.5 ml-0.5">
                  {orders.length}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link
              href="/collections"
              className="p-2 text-foreground/60 hover:text-[#E8B4B8] transition-colors"
              data-testid="link-wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="p-2 text-foreground/60 hover:text-[#E8B4B8] transition-colors relative"
              data-testid="link-cart"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 bg-[#E8B4B8] text-white text-[9px] min-w-[16px] h-4 rounded-full flex items-center justify-center font-bold px-1"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Menu Header */}
              <div className="flex justify-between items-center px-6 py-5 border-b border-[#F8E8E8]">
                <div className="flex items-center gap-2">
                  <img src="/images/nayanika-logo-mark.png" alt="Nayanika" className="w-7 h-7 object-contain" />
                  <span className="text-xl font-semibold font-serif text-foreground">Nayanika</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-foreground/50 hover:text-foreground transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col px-6 py-6 gap-1 flex-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.path}
                      className={`flex items-center py-3 px-3 rounded-xl text-base font-medium transition-all ${
                        location === link.path
                          ? "bg-[#F8E8E8] text-[#E8B4B8]"
                          : "text-foreground/70 hover:bg-[#FFFDF9] hover:text-foreground"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid={`link-mobile-${link.name.toLowerCase().replace(" ", "-")}`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                {/* My Orders in mobile */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="mt-4 pt-4 border-t border-[#F8E8E8]"
                >
                  <Link
                    href="/my-orders"
                    className={`flex items-center justify-between py-3 px-3 rounded-xl text-base font-semibold transition-all ${
                      location === "/my-orders"
                        ? "bg-[#E8B4B8] text-white"
                        : "bg-[#F8E8E8] text-foreground hover:bg-[#E8B4B8]/30"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="link-mobile-my-orders"
                  >
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      <span>My Orders</span>
                    </div>
                    {orders.length > 0 && (
                      <span className="bg-[#E8B4B8] text-white text-xs px-2 py-0.5 rounded-full font-bold">
                        {orders.length}
                      </span>
                    )}
                  </Link>
                </motion.div>
              </nav>

              {/* Bottom CTA */}
              <div className="px-6 py-5 border-t border-[#F8E8E8]">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-white font-medium text-sm"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#F8E8E8] z-40 flex items-center justify-around px-2 py-2 pb-safe">
        {[
          { href: "/", label: "Home", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
          { href: "/collections", label: "Shop", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg> },
          { href: "/my-orders", label: "Orders", icon: <Package width={20} height={20} /> },
          { href: "/cart", label: "Cart", icon: null, isCart: true },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-colors relative ${
              location === item.href ? "text-[#E8B4B8]" : "text-foreground/50"
            }`}
            data-testid={`link-bottom-${item.label.toLowerCase()}`}
          >
            {item.isCart ? (
              <div className="relative">
                <ShoppingBag width={20} height={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#E8B4B8] text-white text-[8px] min-w-[14px] h-3.5 rounded-full flex items-center justify-center font-bold px-0.5">
                    {cartCount}
                  </span>
                )}
              </div>
            ) : item.icon}
            <span className="text-[9px] uppercase tracking-wider font-semibold">{item.label}</span>
          </Link>
        ))}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl text-[#25D366]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          <span className="text-[9px] uppercase tracking-wider font-semibold">Chat</span>
        </a>
      </div>
    </>
  );
}
