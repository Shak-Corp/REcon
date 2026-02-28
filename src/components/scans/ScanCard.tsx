import { Scan } from "@shared/schema";
import { Activity, Terminal, Trash2, CheckCircle2, XCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { useDeleteScan } from "@/hooks/use-scans";
import { Button } from "@/components/ui/button";

const statusConfig = {
  pending: { color: "text-blue-400", border: "border-blue-400/30", bg: "bg-blue-400/10", icon: Clock },
  running: { color: "text-yellow-400", border: "border-yellow-400/50", bg: "bg-yellow-400/10", icon: Activity },
  completed: { color: "text-green-500", border: "border-green-500/30", bg: "bg-green-500/10", icon: CheckCircle2 },
  failed: { color: "text-red-500", border: "border-red-500/30", bg: "bg-red-500/10", icon: XCircle },
};

export function ScanCard({ scan }: { scan: Scan }) {
  const deleteScan = useDeleteScan();
  const config = statusConfig[scan.status as keyof typeof statusConfig] || statusConfig.pending;
  const StatusIcon = config.icon;

  return (
    <div className={`tech-border bg-card p-5 flex flex-col justify-between gap-4 border ${config.border} hover:bg-card/80 transition-all duration-300 group`}>
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary/60" />
            <h3 className="font-bold text-lg font-display tracking-wider text-white">
              {scan.target}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono">
            Protocol: <span className="text-primary">{scan.scanType}</span>
          </p>
        </div>
        
        <div className={`px-3 py-1 text-xs uppercase font-bold tracking-widest flex items-center gap-2 rounded-sm border ${config.border} ${config.bg} ${config.color}`}>
          <StatusIcon className={`w-3 h-3 ${scan.status === 'running' ? 'animate-pulse' : ''}`} />
          {scan.status}
        </div>
      </div>

      <div className="space-y-3">
        {/* Mock progress bar for running state */}
        {scan.status === 'running' && (
          <div className="h-1 w-full bg-secondary overflow-hidden rounded-full">
            <div className="h-full bg-yellow-400 w-1/2 animate-[pulse_2s_ease-in-out_infinite]" />
          </div>
        )}

        <div className="flex justify-between items-end border-t border-primary/10 pt-3 mt-2">
          <div className="text-[10px] text-muted-foreground/60 font-mono">
            INIT: {scan.createdAt ? format(new Date(scan.createdAt), 'yyyy-MM-dd HH:mm:ss') : 'UNKNOWN'}
          </div>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => deleteScan.mutate(scan.id)}
            disabled={deleteScan.isPending}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
