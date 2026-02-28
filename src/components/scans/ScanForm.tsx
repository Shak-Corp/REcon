import { useState } from "react";
import { useCreateScan } from "@/hooks/use-scans";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Crosshair, Cpu, Network } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ScanForm({ onSuccess }: { onSuccess: () => void }) {
  const [target, setTarget] = useState("");
  const [scanType, setScanType] = useState<string>("nmap");
  const createScan = useCreateScan();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) {
      toast({
        title: "Target Required",
        description: "Please specify an IP address or hostname.",
        variant: "destructive"
      });
      return;
    }

    createScan.mutate(
      { target, scanType, options: {} },
      {
        onSuccess: () => {
          toast({
            title: "Uplink Established",
            description: `Scan initiated on ${target} using ${scanType}.`,
          });
          setTarget("");
          onSuccess();
        },
        onError: (err) => {
          toast({
            title: "System Failure",
            description: err.message,
            variant: "destructive"
          });
        }
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-widest text-primary/80 font-display">Target Vector</label>
        <div className="relative">
          <Crosshair className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
          <Input 
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="192.168.1.1 or example.com"
            className="pl-10 bg-background border-primary/30 focus-visible:ring-primary focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 h-12"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs uppercase tracking-widest text-primary/80 font-display">Recon Protocol</label>
        <Select value={scanType} onValueChange={setScanType}>
          <SelectTrigger className="bg-background border-primary/30 focus:ring-primary h-12">
            <SelectValue placeholder="Select protocol" />
          </SelectTrigger>
          <SelectContent className="bg-card border-primary/30">
            <SelectItem value="nmap">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-primary" />
                <span>NMAP (Network Mapper)</span>
              </div>
            </SelectItem>
            <SelectItem value="masscan">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-accent" />
                <span>MASSCAN (Rapid Port)</span>
              </div>
            </SelectItem>
            <SelectItem value="spiderfoot">
              <div className="flex items-center gap-2">
                <Radar className="w-4 h-4 text-purple-500" />
                <span>SPIDERFOOT (OSINT)</span>
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button 
        type="submit" 
        className="w-full btn-tech h-12 text-lg"
        disabled={createScan.isPending}
      >
        {createScan.isPending ? "INITIALIZING..." : "EXECUTE RECON"}
      </Button>
    </form>
  );
}
