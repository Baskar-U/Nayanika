import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CustomDesign() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] pt-32 pb-20 flex items-center justify-center bg-background px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 md:p-16 rounded-3xl elegant-shadow text-center max-w-2xl"
        >
          <div className="w-24 h-24 bg-primary/30 text-secondary rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 font-serif">Request Received</h2>
          <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
            Thank you for sharing your vision with us! Our head designer will review your inspiration and contact you within 24 hours to schedule your personal consultation.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full px-8">
            Submit Another Request
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 -z-10" />

      <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-semibold mb-4 font-serif"
          >
            Design Your Dream Outfit
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70 max-w-2xl mx-auto text-lg"
          >
            Share your vision, and let our master artisans bring it to life. Every custom piece is tailored specifically to your measurements and style.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 md:p-12 rounded-3xl elegant-shadow"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Full Name</label>
                <input required type="text" className="w-full p-4 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Phone Number</label>
                <input required type="tel" className="w-full p-4 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Email Address</label>
                <input required type="email" className="w-full p-4 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Occasion</label>
                <select required className="w-full p-4 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background appearance-none text-foreground">
                  <option value="" disabled selected>Select an occasion</option>
                  <option value="wedding">Wedding / Bridal</option>
                  <option value="reception">Reception</option>
                  <option value="festival">Festival</option>
                  <option value="party">Party / Event</option>
                  <option value="casual">Casual Elegance</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80">Describe Your Vision</label>
              <textarea 
                required 
                rows={5} 
                className="w-full p-4 rounded-xl border border-border focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all bg-background resize-none" 
                placeholder="Tell us about the colors, fabrics, embroidery style, and silhouette you have in mind..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80">Upload Inspiration (Optional)</label>
              <div 
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer ${
                  fileName ? 'border-secondary bg-primary/10' : 'border-border hover:border-secondary/50 bg-background hover:bg-primary/5'
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*"
                />
                
                {fileName ? (
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="font-medium text-foreground">{fileName}</p>
                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setFileName(""); if(fileInputRef.current) fileInputRef.current.value=""; }}
                      className="text-sm text-destructive hover:underline mt-2 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                      <Upload className="w-5 h-5 text-foreground/60" />
                    </div>
                    <p className="font-medium text-foreground/80 mb-1">Click to upload an image</p>
                    <p className="text-sm text-foreground/50">PNG, JPG, up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full h-14 rounded-xl bg-foreground text-white hover:bg-foreground/90 text-lg">
              Request Custom Design
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
