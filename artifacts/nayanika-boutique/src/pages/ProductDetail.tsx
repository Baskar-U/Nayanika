import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { Star, Heart, Check, Ruler, Truck, Shield } from "lucide-react";
import { products } from "@/lib/data";
import { useShop } from "@/context/ShopContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

const SIZES = ["XS", "S", "M", "L", "XL", "Custom"];

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);
  
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { toast } = useToast();
  
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-semibold mb-4">Product Not Found</h1>
        <Button asChild><Link href="/collections">Back to Collections</Link></Button>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    toast({
      title: "Added to Cart",
      description: `${product.name} (Size ${selectedSize}) added to your cart.`,
      duration: 3000,
    });
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: `${product.name} has been ${isWishlisted ? 'removed from' : 'added to'} your wishlist.`,
      duration: 3000,
    });
  };

  const whatsappMessage = encodeURIComponent(`Hi! I'm interested in the ${product.name} (Size: ${selectedSize}) - ₹${product.price}. Could you share more details?`);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-foreground/60 mb-8">
          <Link href="/" className="hover:text-secondary">Home</Link>
          <span>/</span>
          <Link href={`/collections?category=${product.category}`} className="hover:text-secondary">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 mb-24">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2 flex gap-4">
            <div className="flex-1 relative aspect-[3/4] rounded-2xl overflow-hidden bg-primary/10">
              <motion.img 
                initial={{ opacity: 0 }}
                animate={{ opacity: imageLoaded ? 1 : 0 }}
                onLoad={() => setImageLoaded(true)}
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover cursor-crosshair hover:scale-125 transition-transform duration-500 origin-center"
              />
              <button 
                onClick={handleWishlist}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
              >
                <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? "fill-secondary text-secondary" : "text-foreground"}`} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="mb-2">
              <span className="text-sm font-medium tracking-wider text-secondary uppercase">{product.category}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 font-serif">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl md:text-3xl font-medium">₹{product.price.toLocaleString('en-IN')}</span>
              <div className="flex items-center gap-1 bg-primary/30 px-3 py-1 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 fill-secondary text-secondary" />
                <span>{product.rating}</span>
              </div>
            </div>

            <p className="text-foreground/70 text-lg leading-relaxed mb-8 font-light">
              {product.description}
            </p>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium text-foreground">Select Size</span>
                <button className="text-sm text-secondary flex items-center gap-1 hover:underline">
                  <Ruler className="w-4 h-4" /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border rounded-xl text-center transition-all ${
                      selectedSize === size 
                        ? "border-secondary bg-secondary/10 text-secondary font-medium" 
                        : "border-border hover:border-foreground/30 text-foreground/80"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button 
                onClick={handleAddToCart}
                size="lg" 
                className="flex-1 bg-foreground text-white hover:bg-foreground/90 rounded-full h-14 text-lg"
              >
                Add to Cart
              </Button>
              <Button 
                asChild
                size="lg" 
                variant="outline"
                className="flex-1 rounded-full h-14 text-lg border-secondary text-secondary hover:bg-secondary hover:text-white transition-colors"
              >
                <a href={`https://wa.me/919876543210?text=${whatsappMessage}`} target="_blank" rel="noreferrer">
                  Order via WhatsApp
                </a>
              </Button>
            </div>

            <div className="border-t border-border pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-secondary flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Premium Quality</h4>
                  <p className="text-xs text-foreground/60 mt-1">{product.fabric}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Truck className="w-6 h-6 text-secondary flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Custom Fitting</h4>
                  <p className="text-xs text-foreground/60 mt-1">Tailored to your measurements</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-border pt-16">
            <h2 className="text-2xl font-semibold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <Link key={p.id} href={`/product/${p.id}`} className="group flex flex-col bg-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="relative aspect-[3/4] overflow-hidden bg-primary/10">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-foreground/50 uppercase tracking-wider mb-1">{p.category}</p>
                    <h3 className="font-medium text-foreground line-clamp-1 group-hover:text-secondary transition-colors">{p.name}</h3>
                    <p className="mt-2 font-medium">₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
