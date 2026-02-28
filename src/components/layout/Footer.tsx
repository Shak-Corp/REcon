import { ShieldAlert } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-background/90 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-2 text-primary/60">
          <ShieldAlert className="w-5 h-5" />
          <span className="font-display tracking-[0.2em] text-sm uppercase">Secure Reconnaissance Network</span>
        </div>
        
        <div className="text-xs text-muted-foreground/80 tracking-widest uppercase flex flex-col items-center gap-1">
          <p>CONFIDENTIAL // AUTHORIZED PERSONNEL ONLY</p>
          {/* REQUIRED TEXT */}
          <p className="text-primary/80 font-bold mt-2 border border-primary/20 px-4 py-1 bg-primary/5">
            No AI trace all credit to shashank daksh
          </p>
        </div>
      </div>
    </footer>
  );
}
