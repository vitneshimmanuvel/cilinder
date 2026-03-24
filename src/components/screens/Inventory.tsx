import React, { useState } from "react";
import { Search, Filter, Plus, MoreVertical, Package, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { SAMPLE_PRODUCTS } from "@/constants";
import { cn, formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const CATEGORIES = ["All", "Mountain", "Road", "Urban", "Electric", "Kids", "Gravel"];

export function Inventory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = SAMPLE_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Inventory</h1>
          <p className="text-muted-foreground text-sm">Manage your stock and products</p>
        </div>
        <button className="p-2 rounded-full bg-primary text-primary-foreground shadow-lg active:scale-95 transition-transform">
          <Plus className="w-5 h-5" />
        </button>
      </header>

      {/* Search & Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-card border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="p-3 rounded-2xl bg-card border border-border text-muted-foreground hover:text-foreground transition-colors">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border",
              activeCategory === category 
                ? "bg-primary text-primary-foreground border-primary shadow-md" 
                : "bg-card text-muted-foreground border-border hover:border-muted-foreground"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Products ({filteredProducts.length})</h2>
          <span className="text-[10px] font-bold text-muted-foreground">Sorted by Name</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => {
              const isLowStock = product.stock > 0 && product.stock <= product.minStock;
              const isOutOfStock = product.stock === 0;

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-3 rounded-2xl bg-card border border-border flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="relative">
                    <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-background/80 flex items-center justify-center rounded-xl">
                        <XCircle className="w-6 h-6 text-destructive" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold truncate">{product.name}</p>
                        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{product.category}</p>
                      </div>
                      <button className="p-1 text-muted-foreground hover:text-foreground rounded-md transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-sm font-bold">{formatCurrency(product.price)}</p>
                      <div className="flex items-center gap-1.5">
                        {isOutOfStock ? (
                          <span className="text-[10px] font-bold text-destructive bg-destructive/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                            Out of Stock
                          </span>
                        ) : isLowStock ? (
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-600/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Low: {product.stock}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-green-600 bg-green-600/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> In Stock: {product.stock}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
