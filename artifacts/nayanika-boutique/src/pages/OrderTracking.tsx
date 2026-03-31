import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, Scissors, Truck, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OrderTracking() {
  const [orderId, setOrderId] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const [error, setError] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    // Mock tracking logic
    if (orderId.length < 5) {
      setError(true);
      setIsTracking(false);
    } else {
      setError(false);
      setIsTracking(true);
    }
  };

  const steps = [
    { id: 1, title: "Order Placed", date: "Oct 24, 10:30 AM", icon: <Package className="w-5 h-5" />, completed: true },
    { id: 2, title: "Crafting & Processing", date: "Oct 26, 09:15 AM", icon: <Scissors className="w-5 h-5" />, completed: true },
    { id: 3, title: "Shipped", date: "Pending", icon: <Truck className="w-5 h-5" />, completed: false },
    { id: 4, title: "Delivered", date: "Estimated Nov 2", icon: <Home className="w-5 h-5" />, completed: false }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4 font-serif">Track Your Magic</h1>
          <p className="text-foreground/60">Enter your order ID to see the journey of your outfit.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl elegant-shadow mb-12">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Enter Order ID (e.g. NYN-12345)" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background"
              />
            </div>
            <Button type="submit" size="lg" className="h-14 rounded-xl px-8 bg-foreground text-white hover:bg-foreground/90">
              Track Order
            </Button>
          </form>
          {error && <p className="text-destructive mt-3 text-sm">Order not found. Please check your ID and try again.</p>}
        </div>

        {isTracking && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-12 rounded-3xl elegant-shadow"
          >
            <div className="flex justify-between items-center border-b border-border pb-6 mb-10">
              <div>
                <p className="text-sm text-foreground/50 font-medium">ORDER NUMBER</p>
                <p className="text-xl font-semibold">{orderId.toUpperCase()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-foreground/50 font-medium">STATUS</p>
                <p className="text-xl font-semibold text-secondary">In Progress</p>
              </div>
            </div>

            <div className="relative">
              {/* Vertical line connecting steps */}
              <div className="absolute left-6 top-6 bottom-6 w-[2px] bg-border z-0 md:left-1/2 md:-ml-[1px]" />
              
              <div className="space-y-12 relative z-10">
                {steps.map((step, index) => (
                  <div key={step.id} className={`flex items-start md:items-center gap-6 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    
                    <div className="md:w-1/2 flex flex-col pt-1 md:pt-0 md:px-12 text-left md:text-right w-full sm:w-auto">
                      <div className={`md:hidden mb-1 font-medium ${step.completed ? 'text-foreground' : 'text-foreground/40'}`}>
                        {step.title}
                      </div>
                      <div className={`hidden md:block font-medium text-lg ${step.completed ? 'text-foreground' : 'text-foreground/40'}`}>
                        {step.title}
                      </div>
                      <div className={`text-sm ${step.completed ? 'text-foreground/60' : 'text-foreground/40'}`}>
                        {step.date}
                      </div>
                    </div>

                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-sm ${
                      step.completed ? 'bg-secondary text-white' : 'bg-background text-foreground/30'
                    }`}>
                      {step.icon}
                    </div>

                    <div className="md:w-1/2 flex flex-col pt-1 md:pt-0 md:px-12 text-left hidden md:flex opacity-0">
                       {/* Invisible spacer to balance layout */}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-12 bg-primary/20 p-6 rounded-2xl flex items-start gap-4">
              <img src="/images/saree-banarasi.png" alt="Item" className="w-16 h-16 rounded-lg object-cover" />
              <div>
                <h4 className="font-medium">Banarasi Georgette Saree</h4>
                <p className="text-sm text-foreground/60">Expected delivery by Nov 2. Your piece is currently being hand-finished by our artisans.</p>
              </div>
            </div>

          </motion.div>
        )}
      </div>
    </div>
  );
}
