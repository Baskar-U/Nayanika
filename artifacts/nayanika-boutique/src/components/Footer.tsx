import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary/20 pt-16 pb-8 border-t border-border mt-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-semibold tracking-wide block mb-6 text-foreground">
              Nayanika
            </Link>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">
              The Magical Wardrobe. A luxury boutique crafting heirloom-quality ethnic and bridal wear for the modern woman. Elegance in every stitch.
            </p>
            <div className="flex gap-4">
              {/* Social icons placeholders */}
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-foreground hover:bg-secondary hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-foreground hover:bg-secondary hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-foreground hover:bg-secondary hover:text-white transition-colors">
                <span className="sr-only">Pinterest</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="22" y2="10"/><path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z"/><path d="M12 10a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2 2 2 0 0 1-2 2z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-6 text-foreground">Shop</h3>
            <ul className="space-y-4 text-sm text-foreground/70">
              <li><Link href="/collections" className="hover:text-secondary transition-colors">All Collections</Link></li>
              <li><Link href="/collections?category=Sarees" className="hover:text-secondary transition-colors">Silk Sarees</Link></li>
              <li><Link href="/collections?category=Bridal Wear" className="hover:text-secondary transition-colors">Bridal Wear</Link></li>
              <li><Link href="/collections?category=Designer Blouses" className="hover:text-secondary transition-colors">Designer Blouses</Link></li>
              <li><Link href="/custom-design" className="hover:text-secondary transition-colors">Custom Outfits</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-6 text-foreground">Information</h3>
            <ul className="space-y-4 text-sm text-foreground/70">
              <li><Link href="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
              <li><Link href="/order-tracking" className="hover:text-secondary transition-colors">Track Order</Link></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Returns & Exchanges</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-6 text-foreground">Visit Us</h3>
            <ul className="space-y-4 text-sm text-foreground/70">
              <li className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 flex-shrink-0"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>123 Boutique Lane, Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span>hello@nayanikaboutique.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/50 pb-16 md:pb-0">
          <p>© {new Date().getFullYear()} Nayanika Boutique. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
