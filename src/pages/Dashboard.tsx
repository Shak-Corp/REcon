import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/use-auth";
import { useScans } from "@/hooks/use-scans";
import { ScanCard } from "@/components/scans/ScanCard";
import { ScanForm } from "@/components/scans/ScanForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Activity, Plus, Loader2, Radar, Shield, Zap, Globe, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const { data: scans, isLoading: isScansLoading } = useScans();
  const [isNewScanOpen, setIsNewScanOpen] = useState(false);

  if (isAuthLoading || !user) {
    return (
      <AppLayout>
        <div className="min-h-[80vh] flex flex-col items-center justify-center gap-6 gotham-grid">
          <div className="relative">
            <div className="w-20 h-20 border-2 border-primary/20 rounded-full animate-ping" />
            <Loader2 className="w-10 h-10 text-primary animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="font-display tracking-[0.5em] text-xs text-primary animate-pulse">SYNCHRONIZING SECURE TUNNEL...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-background relative">
        <div className="fixed inset-0 pointer-events-none z-50 h-px bg-primary/20 animate-scan w-full" />

        <div className="max-w-[1600px] mx-auto px-6 py-12 space-y-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 border-b border-primary/10 pb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-primary">
                <Shield className="w-5 h-5" />
                <span className="text-[10px] tracking-[0.6em] font-mono">AUTHORIZED OPERATIVE: {user.username.toUpperCase()}</span>
              </div>
              <h1 className="text-5xl font-display font-bold tracking-[0.2em] text-white text-glow">
                INTELLIGENCE HUB
              </h1>
              <div className="flex gap-6 text-[10px] font-mono text-white/40 tracking-widest">
                <span className="flex items-center gap-2"><Activity className="w-3 h-3 text-accent" /> SYSTEM_LOAD: 12.4%</span>
                <span className="flex items-center gap-2"><Globe className="w-3 h-3 text-primary" /> ACTIVE_NODES: 1,024</span>
              </div>
            </div>

            <Dialog open={isNewScanOpen} onOpenChange={setIsNewScanOpen}>
              <DialogTrigger asChild>
                <button className="btn-gotham flex items-center gap-4 group">
                  <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                  <span>INITIALIZE TARGET RECON</span>
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black/95 border-primary/30 text-white sm:max-w-xl p-0 overflow-hidden rounded-none shadow-[0_0_50px_rgba(0,0,0,1)]">
                <div className="p-8 space-y-8">
                  <div className="flex items-center justify-between border-b border-primary/20 pb-4">
                    <h2 className="font-display text-2xl tracking-[0.3em] uppercase">Deployment Config</h2>
                    <Zap className="w-5 h-5 text-primary animate-pulse" />
                  </div>
                  <ScanForm onSuccess={() => setIsNewScanOpen(false)} />
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "NETWORK_COVERAGE", val: "99.8%", icon: Globe },
              { label: "THREAT_DETECTION", val: "ACTIVE", icon: Radar, color: "text-accent" },
              { label: "CORE_TEMP", val: "42°C", icon: Cpu },
              { label: "UPTIME", val: "144:12:08", icon: Activity }
            ].map((stat, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="tech-border p-4 bg-white/[0.02]"
              >
                <div className="flex items-center gap-3 mb-2 opacity-50">
                  <stat.icon className="w-3 h-3" />
                  <span className="text-[8px] tracking-[0.3em] font-mono">{stat.label}</span>
                </div>
                <div className={`text-xl font-display font-bold tracking-widest ${stat.color || 'text-white'}`}>
                  {stat.val}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xs tracking-[0.4em] text-primary uppercase">Active Reconnaissance Streams</h2>
              <div className="h-px flex-1 mx-8 bg-gradient-to-r from-primary/30 to-transparent" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {isScansLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-48 bg-white/5 tech-border animate-pulse" />
                ))
              ) : scans?.map((scan, i) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={scan.id}
                >
                  <ScanCard scan={scan} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
