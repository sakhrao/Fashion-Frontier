import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Menu,
  X,
  Search,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  Mail,
  Phone
} from "lucide-react";
import {
  SiInstagram,
  SiX,
  SiTiktok,
  SiWhatsapp
} from "react-icons/si";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

// Types
type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
};

type CartItem = Product & {
  quantity: number;
};

// Data
const PRODUCTS: Product[] = [
  { id: "1", name: "QASR Signature Hoodie", price: 185, category: "Hoodies", image: "/images/product-1.png" },
  { id: "2", name: "Royal Crest T-Shirt", price: 95, category: "T-Shirts", image: "/images/product-2.png" },
  { id: "3", name: "Sultan Jacket", price: 320, category: "Jackets", image: "/images/product-3.png" },
  { id: "4", name: "Dynasty Cargo Pants", price: 165, category: "Pants", image: "/images/product-4.png" },
  { id: "5", name: "Lion Crest Cap", price: 75, category: "Accessories", image: "/images/product-5.png" },
  { id: "6", name: "Empire Chain Necklace", price: 220, category: "Accessories", image: "/images/product-6.png" },
];

const BEST_SELLERS = [PRODUCTS[0], PRODUCTS[2], PRODUCTS[3], PRODUCTS[5]];

const LOOKBOOK_IMAGES = [
  "/images/lookbook-1.png",
  "/images/lookbook-2.png",
  "/images/lookbook-3.png",
  "/images/lookbook-4.png", // May fallback if not generated
  "/images/lookbook-5.png",
  "/images/lookbook-6.png",
];

const TESTIMONIALS = [
  { name: "Khalid M.", text: "QASR elevated my entire wardrobe. Pure royalty." },
  { name: "Omar S.", text: "Every piece feels like it was made for a king." },
  { name: "Ahmed R.", text: "The craftsmanship is unmatched. Worth every dirham." },
  { name: "Saad A.", text: "I wear QASR and feel unstoppable." },
];

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const { toast } = useToast();
  
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cinematic intro
    const timer = setTimeout(() => setIsLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredProducts = activeCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-cinzel text-primary tracking-widest font-bold"
        >
          QASR
        </motion.h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-500 ${scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center relative">
          <div className="flex items-center gap-4">
            <button data-testid="button-mobile-menu" className="md:hidden text-white hover:text-primary" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
              {['Home', 'Collection', 'About', 'Lookbook', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  data-testid={`link-nav-${item.toLowerCase()}`}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="hover:text-primary transition-colors uppercase"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          
          <div 
            data-testid="link-logo"
            className="text-2xl md:text-3xl font-cinzel font-bold tracking-widest text-primary cursor-pointer absolute left-1/2 -translate-x-1/2"
            onClick={() => scrollTo('home')}
          >
            QASR
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <button 
              data-testid="button-search-toggle"
              className="text-white hover:text-primary transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={20} />
            </button>
            <button 
              data-testid="button-cart-toggle"
              className="text-white hover:text-primary transition-colors relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart size={20} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* SEARCH BAR OVERLAY */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-6 flex items-center gap-4">
                <Search size={20} className="text-muted-foreground" />
                <Input 
                  data-testid="input-search"
                  autoFocus
                  placeholder="SEARCH THE COLLECTION..." 
                  className="border-none bg-transparent text-white focus-visible:ring-0 px-0 h-auto font-montserrat uppercase tracking-widest text-sm"
                />
                <button data-testid="button-search-close" onClick={() => setSearchOpen(false)} className="text-white hover:text-primary">
                  <X size={20} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col"
          >
            <div className="p-4 flex justify-between items-center border-b border-white/10">
              <span className="font-cinzel text-xl text-primary font-bold">MENU</span>
              <button data-testid="button-mobile-menu-close" onClick={() => setMobileMenuOpen(false)} className="text-white">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col p-8 gap-8 text-xl font-cinzel tracking-wider">
              {['Home', 'Collection', 'About', 'Lookbook', 'Bestsellers', 'Testimonials', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  data-testid={`link-mobile-nav-${item.toLowerCase()}`}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-left hover:text-primary transition-colors uppercase"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CART SIDEBAR */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setCartOpen(false)}
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-[#111111] z-50 shadow-2xl border-l border-white/5 flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="font-cinzel text-xl text-primary font-bold">YOUR CART</h2>
                <button data-testid="button-cart-close" onClick={() => setCartOpen(false)} className="text-white hover:text-primary">
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                {cartItems.length === 0 ? (
                  <div className="text-center text-muted-foreground mt-10">
                    <ShoppingCart size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Your cart is empty.</p>
                  </div>
                ) : (
                  cartItems.map(item => (
                    <div key={`cart-item-${item.id}`} data-testid={`cart-item-${item.id}`} className="flex gap-4 bg-black/50 p-4 rounded-lg border border-white/5">
                      <div className="w-20 h-24 bg-black rounded-md overflow-hidden relative">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover opacity-80"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23222"/></svg>';
                          }}
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-sm font-playfair">{item.name}</h3>
                          <p className="text-primary text-sm font-semibold mt-1">${item.price}</p>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3 bg-black rounded border border-white/10 px-2 py-1">
                            <button data-testid={`button-decrease-${item.id}`} onClick={() => updateQuantity(item.id, -1)} className="text-muted-foreground hover:text-white">-</button>
                            <span className="text-sm w-4 text-center">{item.quantity}</span>
                            <button data-testid={`button-increase-${item.id}`} onClick={() => updateQuantity(item.id, 1)} className="text-muted-foreground hover:text-white">+</button>
                          </div>
                          <button data-testid={`button-remove-${item.id}`} onClick={() => removeFromCart(item.id)} className="text-xs text-destructive hover:underline">Remove</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-[#0a0a0a]">
                  <div className="flex justify-between mb-4 font-playfair text-lg">
                    <span>Subtotal</span>
                    <span className="text-primary font-bold">${cartTotal}</span>
                  </div>
                  <Button data-testid="button-checkout" className="w-full bg-primary text-black hover:bg-primary/90 font-bold uppercase tracking-widest h-12">
                    Checkout
                  </Button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="QASR Hero" 
            className="w-full h-full object-cover opacity-60"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"><rect width="1000" height="1000" fill="%23111"/></svg>';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-20">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-cinzel font-bold text-primary tracking-widest mb-4 drop-shadow-2xl">
              QASR
            </h1>
            <p className="text-2xl md:text-3xl font-playfair italic text-white/90 mb-6">Wear Power.</p>
            <div className="w-24 h-px bg-primary mx-auto mb-6" />
            <p className="text-lg md:text-xl font-montserrat text-white/80 mb-10 tracking-widest uppercase text-sm">
              Where royalty meets the streets.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                data-testid="button-shop-hero"
                onClick={() => scrollTo('collection')}
                className="bg-primary text-black hover:bg-white hover:text-black transition-all duration-500 font-bold uppercase tracking-widest px-8 py-6 rounded-none"
              >
                Shop Collection
              </Button>
              <Button 
                data-testid="button-discover-hero"
                onClick={() => scrollTo('about')}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-black transition-all duration-500 font-bold uppercase tracking-widest px-8 py-6 rounded-none bg-transparent"
              >
                Discover More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COLLECTION SECTION */}
      <section id="collection" className="py-24 bg-background relative z-10 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">THE COLLECTION</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-8" />
            
            <div className="flex flex-wrap justify-center gap-4">
              {['All', 'Hoodies', 'T-Shirts', 'Jackets', 'Pants', 'Accessories'].map(cat => (
                <button
                  key={cat}
                  data-testid={`button-filter-${cat.toLowerCase()}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-sm uppercase tracking-wider font-medium transition-colors ${
                    activeCategory === cat 
                      ? 'text-primary border-b border-primary' 
                      : 'text-muted-foreground hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {filteredProducts.map((product, i) => (
              <motion.div 
                key={product.id}
                data-testid={`product-card-${product.id}`}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative cursor-pointer"
              >
                <div className="relative aspect-[3/4] bg-[#111] overflow-hidden mb-6 rounded-sm">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"><rect width="1000" height="1000" fill="%23222"/></svg>';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 to-transparent">
                    <Button 
                      data-testid={`button-add-to-cart-${product.id}`}
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="w-full bg-primary/90 text-black hover:bg-primary font-bold uppercase tracking-widest"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                <div className="text-center">
                  <Badge variant="outline" className="mb-3 border-white/20 text-muted-foreground">{product.category}</Badge>
                  <h3 className="text-xl font-playfair font-semibold mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-primary font-bold tracking-widest">${product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-y border-white/5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-6">THE HOUSE OF QASR</h2>
                <div className="w-16 h-1 bg-primary mb-8" />
                <p className="text-lg text-white/70 font-playfair leading-relaxed mb-6">
                  QASR is not just a brand; it is an empire. Born from the desire to merge the raw energy of streetwear with the opulent refinement of a royal court, every piece is designed for those who command a room.
                </p>
                <p className="text-lg text-white/70 font-playfair leading-relaxed mb-10">
                  Dark as midnight, golden as royalty. We don't follow trends. We build monuments. Wear power. Embody the palace.
                </p>
                
                <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                  {[
                    { value: "+10K", label: "Customers" },
                    { value: "+250", label: "Products" },
                    { value: "+40", label: "Countries" },
                  ].map((stat, i) => (
                    <div key={i}>
                      <p className="text-3xl font-cinzel font-bold text-primary mb-2">{stat.value}</p>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="relative w-64 h-64 md:w-96 md:h-96"
              >
                <div className="absolute inset-0 border border-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-4 border border-primary/50 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <img 
                  src="/images/emblem.png" 
                  alt="QASR Emblem" 
                  className="absolute inset-8 object-contain opacity-90 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* LOOKBOOK SECTION */}
      <section id="lookbook" className="py-24 bg-background border-b border-white/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">LOOKBOOK</h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LOOKBOOK_IMAGES.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                viewport={{ once: true }}
                className={`relative overflow-hidden group rounded-sm ${i === 0 || i === 3 ? 'md:row-span-2' : ''}`}
              >
                <div className="aspect-[3/4] md:aspect-auto md:h-full bg-[#111]">
                  <img 
                    src={src} 
                    alt={`Lookbook ${i+1}`}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"><rect width="1000" height="1000" fill="%23222"/></svg>';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-primary/20 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]">
                    <div className="border border-primary text-primary px-6 py-3 font-cinzel tracking-widest text-sm uppercase">
                      View Look
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLERS CAROUSEL SECTION */}
      <section id="bestsellers" className="py-24 bg-[#0a0a0a] border-b border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">BEST SELLERS</h2>
              <div className="w-16 h-1 bg-primary" />
            </div>
            <div className="hidden md:flex gap-4">
              <button 
                data-testid="button-carousel-prev"
                onClick={() => scrollCarousel('left')}
                className="w-12 h-12 rounded-full border border-primary/50 text-primary flex items-center justify-center hover:bg-primary hover:text-black transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                data-testid="button-carousel-next"
                onClick={() => scrollCarousel('right')}
                className="w-12 h-12 rounded-full border border-primary/50 text-primary flex items-center justify-center hover:bg-primary hover:text-black transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div 
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {BEST_SELLERS.map((product, i) => (
              <motion.div 
                key={`bestseller-${product.id}`}
                data-testid={`bestseller-card-${product.id}`}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="min-w-[280px] md:min-w-[350px] snap-start group relative cursor-pointer"
              >
                <div className="relative aspect-[3/4] bg-[#111] overflow-hidden mb-6 rounded-sm">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"><rect width="1000" height="1000" fill="%23222"/></svg>';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 to-transparent">
                    <Button 
                      data-testid={`button-bestseller-add-${product.id}`}
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="w-full bg-primary/90 text-black hover:bg-primary font-bold uppercase tracking-widest"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-playfair font-semibold mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-primary font-bold tracking-widest">${product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 bg-background border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">WHAT THEY SAY</h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={i}
                data-testid={`testimonial-card-${i}`}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#111] backdrop-blur-md border border-white/10 p-8 rounded-sm hover:border-primary/50 transition-colors"
              >
                <div className="flex gap-1 text-primary mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="font-playfair text-lg text-white/90 italic mb-6">"{testimonial.text}"</p>
                <p className="font-cinzel tracking-widest text-primary font-semibold text-sm uppercase">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#111] via-[#1a1a1a] to-[#111]" />
        <div className="container mx-auto px-4 relative z-10 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-primary mb-4">JOIN THE DYNASTY</h2>
          <p className="text-white/70 font-playfair mb-8">Subscribe to receive exclusive access to new drops, private events, and royal privileges.</p>
          
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => { e.preventDefault(); toast({ title: "Subscribed", description: "Welcome to the dynasty." }); }}>
            <Input 
              data-testid="input-newsletter-email"
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              required
              className="bg-black/50 border-white/20 text-white placeholder:text-white/40 h-14 rounded-none font-montserrat uppercase tracking-wider text-sm focus-visible:ring-primary"
            />
            <Button data-testid="button-newsletter-submit" type="submit" className="bg-primary text-black hover:bg-white hover:text-black font-bold h-14 rounded-none px-8 uppercase tracking-widest transition-colors">
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-[#0a0a0a] border-t border-white/5">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-cinzel font-bold text-white mb-4">GET IN TOUCH</h2>
              <div className="w-16 h-1 bg-primary mb-10" />
              
              <div className="flex flex-col gap-6 mb-10">
                <div className="flex items-center gap-4 text-white/80">
                  <MapPin className="text-primary" />
                  <span className="font-montserrat">Boulevard Plaza, Downtown Dubai, UAE</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <Mail className="text-primary" />
                  <span className="font-montserrat">concierge@qasr-empire.com</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <Phone className="text-primary" />
                  <span className="font-montserrat">+971 4 000 0000</span>
                </div>
              </div>
              
              <div className="flex gap-6">
                <a href="#" data-testid="link-social-instagram" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-all">
                  <SiInstagram size={20} />
                </a>
                <a href="#" data-testid="link-social-x" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-all">
                  <SiX size={20} />
                </a>
                <a href="#" data-testid="link-social-tiktok" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-all">
                  <SiTiktok size={20} />
                </a>
                <a href="#" data-testid="link-social-whatsapp" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-all">
                  <SiWhatsapp size={20} />
                </a>
              </div>
            </div>
            
            <div className="md:w-1/2">
              <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); toast({ title: "Message Sent", description: "Our concierge will contact you shortly." }); }}>
                <Input 
                  data-testid="input-contact-name"
                  placeholder="FULL NAME" 
                  required
                  className="bg-black border-white/10 h-14 rounded-none focus-visible:ring-primary font-montserrat uppercase tracking-wider text-sm"
                />
                <Input 
                  data-testid="input-contact-email"
                  type="email"
                  placeholder="EMAIL ADDRESS" 
                  required
                  className="bg-black border-white/10 h-14 rounded-none focus-visible:ring-primary font-montserrat uppercase tracking-wider text-sm"
                />
                <Textarea 
                  data-testid="input-contact-message"
                  placeholder="YOUR MESSAGE" 
                  required
                  className="bg-black border-white/10 min-h-[150px] rounded-none focus-visible:ring-primary font-montserrat uppercase tracking-wider text-sm resize-none"
                />
                <Button data-testid="button-contact-submit" type="submit" className="bg-primary text-black hover:bg-white hover:text-black font-bold h-14 rounded-none uppercase tracking-widest transition-colors w-full md:w-auto self-start">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-12 border-t border-primary/20">
        <div className="container mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          <h2 className="text-3xl font-cinzel font-bold text-primary tracking-widest mb-2">QASR</h2>
          <p className="text-white/50 font-playfair italic mb-8">Wear Power.</p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm font-montserrat uppercase tracking-widest text-white/60">
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Shipping</a>
            <a href="#" className="hover:text-primary transition-colors">Returns</a>
          </div>
          
          <p className="text-white/40 text-xs font-montserrat tracking-wider">
            &copy; 2025 QASR EMPIRE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            data-testid="button-back-to-top"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-black rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:text-black transition-colors z-40"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
}