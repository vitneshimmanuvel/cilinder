import React from "react";
import { BarChart3, TrendingUp, DollarSign, Package, ArrowUpRight, ArrowDownRight, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { REVENUE_DATA } from "@/constants";
import { formatCurrency, cn } from "@/lib/utils";

export function Analytics() {
  const totalRevenue = REVENUE_DATA.reduce((sum, item) => sum + item.revenue, 0);
  const avgRevenue = totalRevenue / REVENUE_DATA.length;

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground text-sm">Insights and performance metrics</p>
        </div>
        <button className="p-2 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground transition-colors">
          <Calendar className="w-5 h-5" />
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4">
        <div className="p-6 rounded-3xl bg-primary text-primary-foreground shadow-xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-primary-foreground/10 text-primary-foreground">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold bg-primary-foreground/20 px-2 py-1 rounded-full flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +18.4%
            </span>
          </div>
          <div>
            <p className="text-sm opacity-80 font-medium">Monthly Revenue</p>
            <p className="text-3xl font-bold">{formatCurrency(totalRevenue * 4)}</p>
          </div>
          <div className="h-px bg-primary-foreground/20" />
          <div className="flex justify-between items-center text-xs opacity-80">
            <span>Average Order Value</span>
            <span className="font-bold">{formatCurrency(145.20)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-2">
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Sales</p>
              <p className="text-xl font-bold">1,248</p>
              <p className="text-[10px] text-green-500 font-bold mt-1">+12% vs last month</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-2">
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <BarChart3 className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Conversion</p>
              <p className="text-xl font-bold">3.2%</p>
              <p className="text-[10px] text-red-500 font-bold mt-1">-0.5% vs last month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Revenue Performance</h2>
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_DATA}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip 
                cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }}
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  borderColor: "hsl(var(--border))",
                  borderRadius: "12px",
                  fontSize: "12px"
                }}
              />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {REVENUE_DATA.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.revenue > avgRevenue ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"} 
                    opacity={entry.revenue > avgRevenue ? 1 : 0.5}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Categories */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold tracking-tight uppercase text-muted-foreground">Top Categories</h2>
        <div className="space-y-2">
          {[
            { name: "Electronics", share: 45, color: "bg-blue-500" },
            { name: "Accessories", share: 25, color: "bg-purple-500" },
            { name: "Home", share: 20, color: "bg-green-500" },
            { name: "Food", share: 10, color: "bg-amber-500" },
          ].map((cat) => (
            <div key={cat.name} className="p-3 rounded-xl bg-card border border-border space-y-2">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium">{cat.name}</p>
                <p className="text-xs font-bold">{cat.share}%</p>
              </div>
              <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full", cat.color)} style={{ width: `${cat.share}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
