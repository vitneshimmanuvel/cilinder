import React from "react";
import { TrendingUp, AlertCircle, Package, DollarSign, ArrowUpRight, ArrowDownRight, Receipt } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { REVENUE_DATA, SAMPLE_PRODUCTS } from "@/constants";
import { formatCurrency } from "@/lib/utils";

export function Dashboard() {
  const lowStockCount = SAMPLE_PRODUCTS.filter(p => p.stock <= p.minStock).length;
  const outOfStockCount = SAMPLE_PRODUCTS.filter(p => p.stock === 0).length;

  const [recentBills, setRecentBills] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch("/api/bills")
      .then(res => res.json())
      .then(data => setRecentBills(data.slice(-3).reverse()))
      .catch(err => console.error("Error fetching bills:", err));
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Cycle World</h1>
          <p className="text-muted-foreground text-sm">Welcome back, Shop Manager</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-border">
          <span className="text-xs font-bold">SA</span>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-2">
          <div className="flex justify-between items-start">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <DollarSign className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +12%
            </span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">Daily Revenue</p>
            <p className="text-xl font-bold">{formatCurrency(1250.50)}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-2">
          <div className="flex justify-between items-start">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Package className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3" /> -5%
            </span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">Total Orders</p>
            <p className="text-xl font-bold">42</p>
          </div>
        </div>
      </div>

      {/* Stock Alerts */}
      {(lowStockCount > 0 || outOfStockCount > 0) && (
        <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20 flex items-center gap-3">
          <div className="p-2 rounded-full bg-red-500/10 text-red-500">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-red-900 dark:text-red-100">Stock Alerts</p>
            <p className="text-xs text-red-700 dark:text-red-300">
              {outOfStockCount} items out of stock, {lowStockCount} items low.
            </p>
          </div>
          <button className="text-xs font-bold text-red-600 dark:text-red-400 underline underline-offset-4">
            View
          </button>
        </div>
      )}

      {/* Revenue Graph */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Weekly Revenue</h2>
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  borderColor: "hsl(var(--border))",
                  borderRadius: "12px",
                  fontSize: "12px"
                }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="hsl(var(--primary))" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Recent Activity</h2>
        <div className="space-y-2">
          {recentBills.length === 0 ? (
            <div className="p-8 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center space-y-2">
              <Receipt className="w-8 h-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">No recent bills found</p>
            </div>
          ) : (
            recentBills.map((bill) => (
              <div key={bill.id} className="p-3 rounded-xl bg-card border border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <Receipt className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{bill.customerName || "Walk-in Customer"}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(bill.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {bill.items.length} items
                    </p>
                  </div>
                </div>
                <p className="text-sm font-bold">{formatCurrency(bill.total)}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
