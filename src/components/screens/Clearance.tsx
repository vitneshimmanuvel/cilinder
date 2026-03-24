import React, { useState } from "react";
import { Sparkles, Calendar, TrendingDown, CheckCircle2, AlertCircle, ShoppingBag, ChevronRight } from "lucide-react";
import { SAMPLE_PRODUCTS } from "@/constants";
import { cn, formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Clearance() {
  const clearanceProducts = SAMPLE_PRODUCTS.filter(p => p.expiryDate || p.discount || p.stock > 50);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Stock Clearance</h1>
        <p className="text-muted-foreground text-sm">Optimize inventory and clear excess stock</p>
      </header>

      {/* Clearance Insights */}
      <div className="p-4 rounded-3xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold">Smart Suggestions</p>
            <p className="text-xs text-muted-foreground">AI-powered clearance strategies</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="p-3 rounded-2xl bg-card border border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-amber-500" />
              <p className="text-xs font-medium">Clear items expiring in 60 days</p>
            </div>
            <button className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">Apply 15%</button>
          </div>
          <div className="p-3 rounded-2xl bg-card border border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingDown className="w-4 h-4 text-orange-500" />
              <p className="text-xs font-medium">Clear excess stock of Coffee Beans</p>
            </div>
            <button className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">Apply 10%</button>
          </div>
        </div>
      </div>

      {/* Clearance List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Clearance Items ({clearanceProducts.length})</h2>
          <button className="text-xs font-bold text-primary">Bulk Actions</button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <AnimatePresence mode="popLayout">
            {clearanceProducts.map(product => {
              const isExpiring = product.expiryDate;
              const isExcess = product.stock > 50;
              const currentDiscount = product.discount || 0;

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{product.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {isExpiring && (
                          <span className="text-[10px] font-bold text-red-600 bg-red-600/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> Expiring: {product.expiryDate}
                          </span>
                        )}
                        {isExcess && (
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-600/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <ShoppingBag className="w-3 h-3" /> Excess: {product.stock}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{formatCurrency(product.price * (1 - currentDiscount / 100))}</p>
                      {currentDiscount > 0 && (
                        <p className="text-[10px] text-muted-foreground line-through">{formatCurrency(product.price)}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-10 rounded-xl bg-secondary border border-border flex items-center px-4 gap-2">
                      <TrendingDown className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-bold">{currentDiscount}% Discount</span>
                    </div>
                    <button className="h-10 px-4 rounded-xl bg-primary text-primary-foreground text-xs font-bold active:scale-95 transition-transform flex items-center gap-2">
                      Update <ChevronRight className="w-4 h-4" />
                    </button>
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
