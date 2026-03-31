import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Package, ChevronDown, ChevronUp, ArrowRight, ShoppingBag, Truck, Scissors, CheckCircle2, Clock } from "lucide-react";
import { useShop, Order, OrderStatus } from "@/context/ShopContext";
import { Button } from "@/components/ui/button";

const statusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string; icon: JSX.Element }> = {
  placed: {
    label: "Order Placed",
    color: "text-blue-600",
    bgColor: "bg-blue-50 border-blue-100",
    icon: <Clock className="w-4 h-4" />,
  },
  processing: {
    label: "Being Crafted",
    color: "text-amber-600",
    bgColor: "bg-amber-50 border-amber-100",
    icon: <Scissors className="w-4 h-4" />,
  },
  shipped: {
    label: "On the Way",
    color: "text-purple-600",
    bgColor: "bg-purple-50 border-purple-100",
    icon: <Truck className="w-4 h-4" />,
  },
  delivered: {
    label: "Delivered",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 border-emerald-100",
    icon: <CheckCircle2 className="w-4 h-4" />,
  },
};

const trackingSteps: { key: OrderStatus; label: string; icon: JSX.Element }[] = [
  { key: "placed", label: "Order Placed", icon: <Package className="w-4 h-4" /> },
  { key: "processing", label: "Crafting", icon: <Scissors className="w-4 h-4" /> },
  { key: "shipped", label: "Shipped", icon: <Truck className="w-4 h-4" /> },
  { key: "delivered", label: "Delivered", icon: <CheckCircle2 className="w-4 h-4" /> },
];

const statusOrder: OrderStatus[] = ["placed", "processing", "shipped", "delivered"];

function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = statusConfig[order.status];
  const currentStep = statusOrder.indexOf(order.status);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl border border-[#F8E8E8] shadow-[0_4px_24px_rgba(232,180,184,0.10)] overflow-hidden"
      data-testid={`card-order-${order.id}`}
    >
      {/* Card header */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 cursor-pointer select-none"
        onClick={() => setExpanded((p) => !p)}
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#F8E8E8] flex items-center justify-center flex-shrink-0">
            <Package className="w-5 h-5 text-[#E8B4B8]" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#333333]/40 font-semibold mb-0.5">Order Number</p>
            <p className="text-base font-semibold text-[#333333] font-serif">{order.id}</p>
            <p className="text-xs text-[#333333]/50 mt-0.5">{order.date} · {order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#333333]/40 font-semibold mb-0.5">Total</p>
            <p className="text-base font-semibold text-[#333333]">₹{order.total.toLocaleString("en-IN")}</p>
          </div>

          <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${cfg.color} ${cfg.bgColor}`}>
            {cfg.icon}
            {cfg.label}
          </span>

          <div className="text-[#333333]/40 ml-1">
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      {/* Expanded detail */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="detail"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="border-t border-[#F8E8E8] px-6 py-6 space-y-6">

              {/* Tracking stepper */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#333333]/40 font-semibold mb-4">Order Progress</p>
                <div className="flex items-start gap-0 relative">
                  {/* connecting line */}
                  <div className="absolute top-4 left-4 right-4 h-[2px] bg-[#F8E8E8] z-0" />
                  <div
                    className="absolute top-4 left-4 h-[2px] bg-[#E8B4B8] z-0 transition-all duration-700"
                    style={{ width: `${(currentStep / (trackingSteps.length - 1)) * (100 - 8)}%` }}
                  />
                  {trackingSteps.map((step, idx) => {
                    const done = idx <= currentStep;
                    return (
                      <div key={step.key} className="flex flex-col items-center flex-1 relative z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          done
                            ? "bg-[#E8B4B8] border-[#E8B4B8] text-white"
                            : "bg-white border-[#F8E8E8] text-[#333333]/30"
                        }`}>
                          {step.icon}
                        </div>
                        <p className={`text-[9px] uppercase tracking-wide font-semibold mt-2 text-center ${done ? "text-[#E8B4B8]" : "text-[#333333]/30"}`}>
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items list */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#333333]/40 font-semibold mb-3">Items Ordered</p>
                <div className="space-y-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-[#FFFDF9] border border-[#F8E8E8]" data-testid={`item-order-${i}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover flex-shrink-0 border border-[#F8E8E8]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-[#333333] truncate">{item.name}</p>
                        <p className="text-xs text-[#333333]/50">Size: {item.size} · Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-sm text-[#333333] flex-shrink-0">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery + address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#F8E8E8]/50 border border-[#F8E8E8]">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#333333]/40 font-semibold mb-1">Customer</p>
                  <p className="text-sm font-medium text-[#333333]">{order.customerName}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F8E8E8]/50 border border-[#F8E8E8]">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#333333]/40 font-semibold mb-1">Estimated Delivery</p>
                  <p className="text-sm font-medium text-[#333333]">{order.estimatedDelivery}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F8E8E8]/50 border border-[#F8E8E8] sm:col-span-2">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#333333]/40 font-semibold mb-1">Delivery Address</p>
                  <p className="text-sm font-medium text-[#333333]">{order.address}</p>
                </div>
              </div>

              {/* WhatsApp update */}
              <a
                href={`https://wa.me/919876543210?text=Hi%20Nayanika!%20I%20want%20to%20check%20the%20status%20of%20my%20order%20${encodeURIComponent(order.id)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#1a9e4d] font-semibold text-sm hover:bg-[#25D366]/20 transition-colors"
                data-testid={`button-whatsapp-order-${order.id}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Ask About This Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function MyOrders() {
  const { orders } = useShop();

  return (
    <div className="min-h-screen pt-24 pb-28 bg-[#FFFDF9]">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#E8B4B8] font-semibold mb-2">Your Journey</p>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-[#333333]">My Orders</h1>
          <p className="text-[#333333]/55 mt-2 text-sm">Track and manage all your Nayanika orders in one place.</p>
        </motion.div>

        {orders.length === 0 ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl border border-[#F8E8E8] shadow-[0_4px_24px_rgba(232,180,184,0.08)] p-12 text-center"
            data-testid="empty-orders"
          >
            <div className="w-20 h-20 rounded-full bg-[#F8E8E8] flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-9 h-9 text-[#E8B4B8]" />
            </div>
            <h2 className="text-xl font-serif font-semibold text-[#333333] mb-3">No orders yet</h2>
            <p className="text-[#333333]/55 text-sm mb-8 max-w-xs mx-auto leading-relaxed">
              Your order history will appear here once you place your first order with Nayanika.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                className="rounded-full bg-[#E8B4B8] hover:bg-[#d9a0a4] text-white border-0 shadow-[0_4px_16px_rgba(232,180,184,0.35)]"
                data-testid="button-shop-now"
              >
                <Link href="/collections">
                  Shop Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-[#E8B4B8]/50 text-[#B07A7E] hover:bg-[#F8E8E8]"
                data-testid="button-custom-design"
              >
                <Link href="/custom-design">Request Custom Design</Link>
              </Button>
            </div>
          </motion.div>
        ) : (
          /* Orders list */
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-[#333333]/50">{orders.length} order{orders.length > 1 ? "s" : ""} found</p>
              <Link href="/collections" className="text-sm text-[#E8B4B8] font-medium hover:text-[#B07A7E] flex items-center gap-1" data-testid="link-continue-shopping">
                Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
