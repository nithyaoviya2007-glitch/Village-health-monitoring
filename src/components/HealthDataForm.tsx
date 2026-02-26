import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { assessRisk, VillageHealthData } from "@/lib/riskAssessment";
import { useHealthStore } from "@/store/healthStore";
import { RiskBadge } from "@/components/RiskBadge";
import { Droplets, Plus } from "lucide-react";
import { toast } from "sonner";

const waterSources = ["Well", "River", "Borehole", "Rainwater", "Pond", "Tap/Piped"];

export function HealthDataForm() {
  const addRecord = useHealthStore((s) => s.addRecord);
  const [villageName, setVillageName] = useState("");
  const [symptomsCount, setSymptomsCount] = useState(0);
  const [waterSource, setWaterSource] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [pH, setPH] = useState(7);
  const [turbidity, setTurbidity] = useState(1);
  const [contaminationLevel, setContaminationLevel] = useState(0);
  const [previewRisk, setPreviewRisk] = useState<ReturnType<typeof assessRisk> | null>(null);

  const updatePreview = (s: number, p: number, t: number, c: number) => {
    setPreviewRisk(assessRisk({ symptomsCount: s, pH: p, turbidity: t, contaminationLevel: c }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!villageName.trim() || !waterSource) {
      toast.error("Please fill in village name and water source.");
      return;
    }
    const risk = assessRisk({ symptomsCount, pH, turbidity, contaminationLevel });
    const record: VillageHealthData = {
      id: crypto.randomUUID(),
      villageName: villageName.trim(),
      symptomsCount,
      waterSource,
      date,
      pH,
      turbidity,
      contaminationLevel,
      riskLevel: risk,
      createdAt: new Date().toISOString(),
    };
    addRecord(record);
    toast.success(`Record added for ${villageName} — ${risk} Risk`);
    if (risk === "High") {
      toast.warning(`⚠ High risk detected for ${villageName}!`);
    }
    // Reset
    setVillageName("");
    setSymptomsCount(0);
    setWaterSource("");
    setDate(new Date().toISOString().split("T")[0]);
    setPH(7);
    setTurbidity(1);
    setContaminationLevel(0);
    setPreviewRisk(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Droplets className="h-5 w-5 text-primary" />
          New Health Report
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Village info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="village">Village Name</Label>
              <Input id="village" placeholder="e.g. Mabira" value={villageName} onChange={(e) => setVillageName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms Count</Label>
              <Input id="symptoms" type="number" min={0} value={symptomsCount} onChange={(e) => { const v = Number(e.target.value); setSymptomsCount(v); updatePreview(v, pH, turbidity, contaminationLevel); }} />
            </div>
            <div className="space-y-2">
              <Label>Water Source</Label>
              <Select value={waterSource} onValueChange={setWaterSource}>
                <SelectTrigger><SelectValue placeholder="Select source" /></SelectTrigger>
                <SelectContent>
                  {waterSources.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Water quality */}
          <div className="rounded-lg border bg-muted/30 p-4 space-y-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Water Quality</h3>
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <Label>pH Level</Label>
                  <span className="font-mono text-muted-foreground">{pH.toFixed(1)}</span>
                </div>
                <Slider min={0} max={14} step={0.1} value={[pH]} onValueChange={([v]) => { setPH(v); updatePreview(symptomsCount, v, turbidity, contaminationLevel); }} />
                <p className="text-xs text-muted-foreground">Safe range: 6.5 – 8.5</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <Label>Turbidity (NTU)</Label>
                  <span className="font-mono text-muted-foreground">{turbidity}</span>
                </div>
                <Slider min={0} max={50} step={1} value={[turbidity]} onValueChange={([v]) => { setTurbidity(v); updatePreview(symptomsCount, pH, v, contaminationLevel); }} />
                <p className="text-xs text-muted-foreground">Safe: below 5 NTU</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <Label>Contamination Level</Label>
                  <span className="font-mono text-muted-foreground">{contaminationLevel}%</span>
                </div>
                <Slider min={0} max={100} step={1} value={[contaminationLevel]} onValueChange={([v]) => { setContaminationLevel(v); updatePreview(symptomsCount, pH, turbidity, v); }} />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="flex items-center justify-between">
            <div>{previewRisk && <RiskBadge level={previewRisk} size="lg" />}</div>
            <Button type="submit" className="gap-2">
              <Plus className="h-4 w-4" /> Submit Report
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
