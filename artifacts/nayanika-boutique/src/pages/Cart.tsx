import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { Button } from "@/components/ui/button";

export function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useShop();

  const isCartEmpty = cart.length === 0;
  const shipping = isCartEmpty ? 0 : 500; // Flat shipping rate
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <h1 className="text-3xl md:text-4xl font-semibold mb-10 font-serif">Your Shopping Cart</h1>

        {isCartEmpty ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl elegant-shadow"
          >
            <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-10 h-10 text-secondary" />
            </div>
            <h2 className="text-2xl font-medium mb-4">Your cart is empty</h2>
            <p className="text-foreground/60 mb-8 max-w-md text-center">Looks like you haven't added any beautiful pieces to your cart yet.</p>
            <Button asChild size="lg" className="rounded-full bg-secondary hover:bg-secondary/90 px-8">
              <Link href="/collections">Continue Shopping</Link>
            </Button>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    key={`${item.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    className="flex gap-6 bg-white p-4 rounded-2xl elegant-shadow"
                  >
                    <Link href={`/product/${item.id}`} className="w-24 h-32 md:w-32 md:h-40 rounded-xl overflow-hidden flex-shrink-0 bg-primary/10">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </Link>
                    
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <p className="text-xs text-foreground/50 uppercase tracking-wider mb-1">{item.category}</p>
                          <Link href={`/product/${item.id}`} className="text-lg font-medium hover:text-secondary transition-colors line-clamp-1">
                            {item.name}
                          </Link>
                          <p className="text-sm text-foreground/70 mt-1">Size: <span className="font-medium text-foreground">{item.size}</span></p>
                        </div>
                        <p className="font-semibold text-lg">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center bg-background rounded-full border border-border">
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-foreground hover:text-secondary disabled:opacity-50"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-foreground hover:text-secondary"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-foreground/50 hover:text-destructive transition-colors flex items-center gap-1 text-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white p-8 rounded-3xl elegant-shadow sticky top-32">
                <h3 className="text-xl font-medium mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-foreground/80">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-foreground/80">
                    <span>Shipping</span>
                    <span>₹{shipping.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between items-center">
                    <span className="font-medium text-lg">Total</span>
                    <span className="font-semibold text-2xl text-secondary">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                
                <Button asChild size="lg" className="w-full rounded-full bg-foreground text-white hover:bg-foreground/90 h-14 text-lg">
                  <Link href="/checkout">
                    Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-foreground/50">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
