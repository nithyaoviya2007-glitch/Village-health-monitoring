import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertBanner } from "@/components/AlertBanner";
import { HealthDataForm } from "@/components/HealthDataForm";
import { VillageDashboard } from "@/components/VillageDashboard";
import { Activity, ClipboardPlus } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto flex items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">CommunityHealth</h1>
            <p className="text-xs text-muted-foreground">Rural Health Monitoring System</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <AlertBanner />

        <Tabs defaultValue="dashboard" className="space-y-4">
          <TabsList>
            <TabsTrigger value="dashboard" className="gap-1.5">
              <Activity className="h-4 w-4" /> Dashboard
            </TabsTrigger>
            <TabsTrigger value="report" className="gap-1.5">
              <ClipboardPlus className="h-4 w-4" /> New Report
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <VillageDashboard />
          </TabsContent>
          <TabsContent value="report">
            <HealthDataForm />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
