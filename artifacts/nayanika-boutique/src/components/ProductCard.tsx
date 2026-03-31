import { Link } from "wouter";
import { Heart, Star } from "lucide-react";
import { Product } from "@/lib/data";
import { useShop } from "@/context/ShopContext";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useShop();
  const { toast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: `${product.name} has been ${isWishlisted ? 'removed from' : 'added to'} your wishlist.`,
      duration: 3000,
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-transparent hover:border-card-border"
    >
      <Link href={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-primary/10">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <button 
          onClick={handleWishlist}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-colors z-10"
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-secondary text-secondary" : "text-foreground"}`} 
          />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-gradient-to-t from-black/50 to-transparent">
          <span className="w-full block text-center bg-white/90 backdrop-blur-sm text-foreground py-2 rounded-lg text-sm font-medium">
            View Details
          </span>
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-foreground/50 uppercase tracking-wider mb-1">{product.category}</p>
            <Link href={`/product/${product.id}`} className="font-medium text-foreground hover:text-secondary transition-colors line-clamp-1">
              {product.name}
            </Link>
          </div>
          <div className="flex items-center gap-1 bg-primary/30 px-2 py-1 rounded text-xs font-medium">
            <Star className="w-3 h-3 fill-secondary text-secondary" />
            <span>{product.rating}</span>
          </div>
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-lg font-semibold">₹{product.price.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </motion.div>
  );
}
