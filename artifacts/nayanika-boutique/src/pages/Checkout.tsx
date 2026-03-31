import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, Wallet, Smartphone, ArrowRight } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { Button } from "@/components/ui/button";

export function Checkout() {
  const [, setLocation] = useLocation();
  const { cart, cartTotal, placeOrder } = useShop();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    email: "", phone: "", firstName: "", lastName: "", 
    address: "", city: "", state: "", pincode: "", paymentMethod: "upi"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else handlePlaceOrder();
  };

  const handlePlaceOrder = () => {
    const customerName = `${formData.firstName} ${formData.lastName}`.trim() || "Valued Customer";
    const address = `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`;
    const order = placeOrder(customerName, address);
    setPlacedOrderId(order.id);
    setIsSuccess(true);
  };

  if (cart.length === 0 && !isSuccess) {
    setLocation("/cart");
    return null;
  }

  const shipping = 500;
  const total = cartTotal + shipping;

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-[#FFFDF9]">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="bg-white p-10 md:p-14 rounded-3xl shadow-[0_8px_40px_rgba(232,180,184,0.18)] text-center max-w-md mx-auto border border-[#F8E8E8]"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 260 }}
            className="w-20 h-20 bg-[#F8E8E8] rounded-full flex items-center justify-center mx-auto mb-7"
          >
            <Check className="w-9 h-9 text-[#E8B4B8]" />
          </motion.div>
          <h2 className="text-3xl font-serif font-semibold text-[#333333] mb-3">Order Confirmed!</h2>
          <p className="text-[#333333]/60 mb-2 leading-relaxed text-sm">
            Thank you for choosing Nayanika. Your order has been placed successfully.
          </p>
          <div className="inline-flex items-center gap-2 bg-[#F8E8E8] rounded-full px-5 py-2 mb-7 mt-2">
            <span className="text-xs uppercase tracking-wider text-[#B07A7E] font-semibold">Order ID:</span>
            <span className="text-sm font-bold text-[#333333] font-serif">{placedOrderId}</span>
          </div>
          <p className="text-[#333333]/50 text-xs mb-8">We'll start crafting your piece with love and care. Check your order status anytime in "My Orders".</p>
          <div className="flex flex-col gap-3">
            <Button asChild size="lg" className="rounded-full bg-[#E8B4B8] hover:bg-[#d9a0a4] text-white border-0 w-full shadow-[0_4px_16px_rgba(232,180,184,0.35)]">
              <Link href="/my-orders">View My Orders</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full w-full border-[#E8B4B8]/50 text-[#B07A7E] hover:bg-[#F8E8E8]">
              <Link href="/collections">Continue Shopping</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <h1 className="text-3xl font-semibold mb-8 font-serif">Checkout</h1>

        {/* Stepper */}
        <div className="flex items-center mb-12 max-w-3xl">
          {[
            { num: 1, label: "Details" },
            { num: 2, label: "Shipping" },
            { num: 3, label: "Payment" }
          ].map((s, i) => (
            <div key={s.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step >= s.num ? "bg-secondary text-white" : "bg-primary/20 text-foreground/50"
                }`}>
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-xs font-medium ${step >= s.num ? "text-foreground" : "text-foreground/50"}`}>{s.label}</span>
              </div>
              {i < 2 && (
                <div className={`flex-1 h-[2px] mx-4 transition-colors ${step > s.num ? "bg-secondary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Form Area */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white p-8 rounded-3xl elegant-shadow">
              <form onSubmit={handleNext}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h2 className="text-xl font-medium mb-6">Contact Information</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">First Name</label>
                          <input required name="firstName" value={formData.firstName} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">Last Name</label>
                          <input required name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">Email Address</label>
                          <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">Phone Number</label>
                          <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h2 className="text-xl font-medium mb-6">Shipping Address</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 md:col-span-2">
                          <label className="text-sm font-medium text-foreground/80">Street Address</label>
                          <input required name="address" value={formData.address} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">City</label>
                          <input required name="city" value={formData.city} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">State</label>
                          <input required name="state" value={formData.state} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground/80">PIN Code</label>
                          <input required name="pincode" value={formData.pincode} onChange={handleChange} className="w-full p-3 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h2 className="text-xl font-medium mb-6">Payment Method</h2>
                      <div className="space-y-4">
                        {[
                          { id: "upi", title: "UPI / QR Code", icon: <Smartphone className="w-5 h-5 text-secondary" /> },
                          { id: "card", title: "Credit / Debit Card", icon: <CreditCard className="w-5 h-5 text-secondary" /> },
                          { id: "cod", title: "Cash on Delivery", icon: <Wallet className="w-5 h-5 text-secondary" /> }
                        ].map((method) => (
                          <label key={method.id} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === method.id ? 'border-secondary bg-secondary/5' : 'border-border hover:border-foreground/30'}`}>
                            <input 
                              type="radio" 
                              name="paymentMethod" 
                              value={method.id} 
                              checked={formData.paymentMethod === method.id} 
                              onChange={handleChange}
                              className="hidden" 
                            />
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-4 ${formData.paymentMethod === method.id ? 'border-secondary' : 'border-border'}`}>
                              {formData.paymentMethod === method.id && <div className="w-2.5 h-2.5 bg-secondary rounded-full" />}
                            </div>
                            {method.icon}
                            <span className="ml-3 font-medium">{method.title}</span>
                          </label>
                        ))}
                      </div>
                      
                      <div className="mt-8 p-4 bg-primary/20 rounded-xl text-sm text-foreground/80 border border-primary/30 flex items-start gap-3">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary flex-shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                        <p>Note: This is a demo checkout. Real payments are disabled. Selecting any option will proceed to confirm the mock order.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-10 flex justify-between items-center">
                  {step > 1 ? (
                    <button type="button" onClick={() => setStep(step - 1)} className="font-medium text-foreground/60 hover:text-foreground">
                      Back
                    </button>
                  ) : <div></div>}
                  <Button type="submit" size="lg" className="rounded-full bg-foreground text-white hover:bg-foreground/90 px-8">
                    {step === 3 ? "Place Order" : "Continue"} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 rounded-3xl elegant-shadow sticky top-32 border border-border">
              <h3 className="font-medium mb-4">Order Summary</h3>
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4">
                    <div className="w-16 h-20 rounded-lg overflow-hidden bg-primary/10 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="font-medium line-clamp-1">{item.name}</p>
                      <p className="text-foreground/50">Size: {item.size} • Qty: {item.quantity}</p>
                      <p className="font-medium mt-1">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 pt-4 border-t border-border text-sm">
                <div className="flex justify-between text-foreground/70">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-foreground/70">
                  <span>Shipping</span>
                  <span>₹{shipping.toLocaleString('en-IN')}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between items-center">
                  <span className="font-medium">Total</span>
                  <span className="font-semibold text-xl text-secondary">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
