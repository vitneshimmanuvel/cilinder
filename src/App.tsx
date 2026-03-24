import React, { useState } from "react";
import { ThemeProvider } from "./lib/ThemeContext";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/screens/Dashboard";
import { Billing } from "./components/screens/Billing";
import { Inventory } from "./components/screens/Inventory";
import { Clearance } from "./components/screens/Clearance";
import { Analytics } from "./components/screens/Analytics";
import { Settings } from "./components/screens/Settings";
import { motion, AnimatePresence } from "motion/react";
import { X, Receipt, Package, Sparkles, XCircle } from "lucide-react";

function AppContent() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showQuickAction, setShowQuickAction] = useState(false);

  const renderScreen = () => {
    switch (activeTab) {
      case "dashboard": return <Dashboard />;
      case "billing": return <Billing />;
      case "inventory": return <Inventory />;
      case "clearance": return <Clearance />;
      case "analytics": return <Analytics />;
      case "settings": return <Settings />;
      default: return <Dashboard />;
    }
  };

  const handleQuickAction = (tab: string) => {
    setActiveTab(tab);
    setShowQuickAction(false);
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onQuickAction={() => setShowQuickAction(true)}
    >
      {renderScreen()}

      {/* Quick Action Modal */}
      <AnimatePresence>
        {showQuickAction && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickAction(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="fixed bottom-32 left-6 right-6 bg-card border border-border rounded-3xl p-6 shadow-2xl z-[70] space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold tracking-tight">Quick Actions</h3>
                <button 
                  onClick={() => setShowQuickAction(false)}
                  className="p-2 rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <button 
                  onClick={() => handleQuickAction("billing")}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-primary text-primary-foreground">
                    <Receipt className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">New Bill</span>
                </button>

                <button 
                  onClick={() => handleQuickAction("inventory")}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 hover:bg-blue-500/10 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-blue-500 text-white">
                    <Package className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Add Stock</span>
                </button>

                <button 
                  onClick={() => handleQuickAction("clearance")}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-amber-500 text-white">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Clearance</span>
                </button>
              </div>

              <button 
                onClick={() => handleQuickAction("settings")}
                className="w-full p-4 rounded-2xl bg-secondary text-secondary-foreground text-xs font-bold border border-border flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" />
                Cancel
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
