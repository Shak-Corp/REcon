import { Link } from "wouter";
import { Radar, Terminal, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="border-b border-primary/20 bg-background/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Radar className="w-8 h-8 text-primary animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-0 border border-primary/20 rounded-full animate-ping" />
            </div>
            <Link href="/" className="font-display text-2xl font-bold tracking-[0.3em] text-glow cursor-pointer">
              SHAK<span className="text-white">-</span>RECON
            </Link>
          </div>

          <div className="flex items-center gap-8">
            {isAuthenticated && user ? (
              <>
                <Link href="/dashboard" className="text-[10px] tracking-[0.4em] hover:text-primary transition-all duration-300 flex items-center gap-3 group">
                  <Terminal className="w-3 h-3 group-hover:animate-pulse" />
                  CORE_TERMINAL
                </Link>
                <div className="h-4 w-px bg-primary/20" />
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-end">
                    <span className="text-[8px] text-primary/60 tracking-[0.3em] font-mono">OPERATIVE_ID</span>
                    <span className="text-[10px] text-white tracking-widest font-mono">{user.username.toUpperCase()}</span>
                  </div>
                  <button 
                    onClick={() => logout()}
                    className="p-2 border border-primary/20 hover:border-destructive/50 hover:bg-destructive/10 text-primary hover:text-destructive transition-all duration-500 group"
                  >
                    <LogOut className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </>
            ) : (
              <Link href="/" className="btn-gotham text-[10px] py-2 px-6">
                INITIALIZE_UPLINK
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
