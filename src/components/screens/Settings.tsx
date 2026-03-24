import React from "react";
import { User, Building2, Bell, Shield, Moon, Sun, Globe, LogOut, ChevronRight, HelpCircle } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

export function Settings() {
  const { theme, toggleTheme } = useTheme();

  const SETTINGS_GROUPS = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Personal Details", value: "Admin User", color: "text-blue-500" },
        { icon: Building2, label: "Business Profile", value: "Cycle World", color: "text-purple-500" },
      ]
    },
    {
      title: "Preferences",
      items: [
        { icon: Bell, label: "Notifications", value: "Enabled", color: "text-amber-500" },
        { icon: Shield, label: "Security", value: "2FA Active", color: "text-green-500" },
        { icon: Globe, label: "Language", value: "English", color: "text-blue-500" },
      ]
    },
    {
      title: "Support",
      items: [
        { icon: HelpCircle, label: "Help Center", value: "", color: "text-muted-foreground" },
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account and preferences</p>
      </header>

      {/* Profile Header */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
            <span className="text-2xl font-bold text-primary">SA</span>
          </div>
          <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-primary-foreground border-2 border-card">
            <User className="w-3 h-3" />
          </button>
        </div>
        <div>
          <h2 className="text-lg font-bold">Store Administrator</h2>
          <p className="text-sm text-muted-foreground">admin@clearstock.pro</p>
        </div>
        <button className="px-6 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-bold border border-border">
          Edit Profile
        </button>
      </div>

      {/* Theme Toggle */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-sm font-bold">Dark Mode</p>
            <p className="text-[10px] text-muted-foreground">Adjust app appearance</p>
          </div>
        </div>
        <button 
          onClick={toggleTheme}
          className={cn(
            "w-12 h-6 rounded-full p-1 transition-colors relative",
            theme === "dark" ? "bg-primary" : "bg-secondary"
          )}
        >
          <div className={cn(
            "w-4 h-4 rounded-full bg-white shadow-sm transition-transform",
            theme === "dark" ? "translate-x-6" : "translate-x-0"
          )} />
        </button>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {SETTINGS_GROUPS.map((group) => (
          <div key={group.title} className="space-y-3">
            <h3 className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground px-2">{group.title}</h3>
            <div className="rounded-2xl bg-card border border-border shadow-sm overflow-hidden divide-y divide-border">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.label} className="w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn("p-2 rounded-lg bg-secondary", item.color)}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.value && <span className="text-xs text-muted-foreground">{item.value}</span>}
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <button className="w-full p-4 rounded-2xl bg-destructive/5 border border-destructive/20 text-destructive flex items-center justify-center gap-2 font-bold active:scale-95 transition-transform">
        <LogOut className="w-5 h-5" />
        Log Out
      </button>

      <div className="text-center pb-8">
        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Cycle World v2.4.0</p>
      </div>
    </div>
  );
}
