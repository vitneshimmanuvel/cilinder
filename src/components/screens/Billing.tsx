import React, { useState } from "react";
import { Search, Plus, Minus, Trash2, CreditCard, User, Receipt, ChevronRight } from "lucide-react";
import { SAMPLE_PRODUCTS } from "@/constants";
import { BillItem, Product } from "@/types";
import { cn, formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Billing() {
  const [cart, setCart] = useState<BillItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [customerName, setCustomerName] = useState("");

  const [isGenerating, setIsGenerating] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleGenerateBill = async () => {
    if (cart.length === 0) return;
    
    setIsGenerating(true);
    try {
      const response = await fetch("/api/bills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          items: cart,
          subtotal,
          tax,
          total
        })
      });

      if (response.ok) {
        setSuccessMessage("Bill generated successfully!");
        setCart([]);
        setCustomerName("");
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        alert("Failed to generate bill");
      }
    } catch (error) {
      console.error("Error generating bill:", error);
      alert("An error occurred while generating the bill");
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredProducts = SAMPLE_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">New Bill</h1>
        <p className="text-muted-foreground text-sm">Create a new invoice for customer</p>
      </header>

      {/* Success Message */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 rounded-2xl bg-green-500 text-white text-center font-bold shadow-lg"
          >
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Customer Info */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <User className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Customer Name (Optional)" 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium placeholder:text-muted-foreground"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>
      </div>

      {/* Product Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search products..." 
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-card border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Quick Add List */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {filteredProducts.slice(0, 5).map(product => (
          <button
            key={product.id}
            onClick={() => addToCart(product)}
            className="flex-shrink-0 p-3 rounded-xl bg-card border border-border flex flex-col items-center gap-2 w-24 active:scale-95 transition-transform"
          >
            <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
            <span className="text-[10px] font-bold truncate w-full text-center">{product.name}</span>
          </button>
        ))}
      </div>

      {/* Cart Items */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Cart Items ({cart.length})</h2>
          {cart.length > 0 && (
            <button onClick={() => setCart([])} className="text-xs font-bold text-destructive">Clear All</button>
          )}
        </div>
        
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {cart.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center space-y-2"
              >
                <Receipt className="w-8 h-8 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">Your cart is empty</p>
              </motion.div>
            ) : (
              cart.map(item => (
                <motion.div 
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-3 rounded-xl bg-card border border-border flex items-center justify-between"
                >
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{formatCurrency(item.price)} / unit</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-secondary rounded-lg p-1">
                      <button onClick={() => updateQuantity(item.productId, -1)} className="p-1 hover:bg-background rounded-md transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, 1)} className="p-1 hover:bg-background rounded-md transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.productId)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Summary & Checkout */}
      {cart.length > 0 && (
        <div className="p-6 rounded-3xl bg-primary text-primary-foreground shadow-xl space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm opacity-80">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm opacity-80">
              <span>Tax (10%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="h-px bg-primary-foreground/20 my-2" />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
          <button 
            onClick={handleGenerateBill}
            disabled={isGenerating}
            className="w-full py-4 bg-primary-foreground text-primary rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-lg disabled:opacity-50"
          >
            <CreditCard className="w-5 h-5" />
            {isGenerating ? "Generating..." : "Generate Bill"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
