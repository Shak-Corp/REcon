import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/use-auth";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Shield, Lock, Loader2 } from "lucide-react";

export default function Home() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ username, password });
      window.location.href = "/dashboard";
    } catch (err) {
      setError("AUTHENTICATION FAILED: INVALID CREDENTIALS");
    }
  };

  if (isAuthenticated) {
    window.location.href = "/dashboard";
    return null;
  }

  return (
    <AppLayout>
      <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden gotham-grid">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>

        <div className="relative z-10 w-full max-w-md px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="tech-border bg-black/60 backdrop-blur-2xl p-8 space-y-8 shadow-2xl"
          >
            <div className="text-center space-y-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-block p-3 border border-primary/30 rounded-full mb-4"
              >
                <Shield className="w-8 h-8 text-primary" />
              </motion.div>
              <h1 className="text-4xl font-display font-bold tracking-[0.4em] text-white text-glow">
                SHAK-RECON
              </h1>
              <p className="text-[10px] tracking-[0.5em] text-primary/60 font-mono uppercase">
                Secure Intelligence Terminal
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="relative group">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="OPERATIVE IDENTIFIER"
                    className="w-full bg-white/5 border border-primary/20 p-4 font-mono text-xs tracking-widest focus:outline-none focus:border-primary transition-colors placeholder:text-white/20"
                    required
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-500 group-focus-within:w-full" />
                </div>
                <div className="relative group">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="CLEARANCE ACCESS CODE"
                    className="w-full bg-white/5 border border-primary/20 p-4 font-mono text-xs tracking-widest focus:outline-none focus:border-primary transition-colors placeholder:text-white/20"
                    required
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-500 group-focus-within:w-full" />
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-[10px] text-destructive font-mono tracking-widest text-center"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-gotham w-full flex items-center justify-center gap-3 group"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Lock className="w-4 h-4 group-hover:text-white transition-colors" />
                    <span>AUTHORIZE ACCESS</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 text-center">
              <p className="text-[9px] text-white/30 font-mono tracking-[0.2em] leading-loose">
                NOTICE: UNAUTHORIZED ATTEMPTS TO ACCESS THIS TERMINAL ARE LOGGED AND TRACED.
                <br />
                CREDIT: SHASHANK DAKSH
              </p>
            </div>
          </motion.div>
        </div>

        {/* Floating Data Decor */}
        <div className="absolute top-20 right-20 font-mono text-[8px] text-primary/20 space-y-1 pointer-events-none hidden lg:block">
          <p>UPLINK_STATUS: ESTABLISHED</p>
          <p>ENCRYPTION: AES-256-GCM</p>
          <p>NODE_IDENT: RECON_ALPHA_01</p>
        </div>
      </div>
    </AppLayout>
  );
}
