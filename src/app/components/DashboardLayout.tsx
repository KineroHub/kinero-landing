import { Outlet } from "react-router";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardHeader } from "./DashboardHeader";
import { ActivitySidebar } from "./ActivitySidebar";
import { ProjectCard } from "./ProjectCard";
import { CallCard } from "./CallCard";
import { FinancialTrends } from "./FinancialTrends";
import { DistributionDashboard } from "./DistributionDashboard";
import { CreateCall } from "./CreateCall";
import { ScrollArea } from "./ui/scroll-area";
import { useState } from "react";

export function DashboardLayout() {
  const [currentView, setCurrentView] = useState("createCall");

  return (
    <div className="flex h-screen bg-[#111111] overflow-hidden">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        
        <ScrollArea className="flex-1">
          {currentView === "createCall" ? (
            <CreateCall />
          ) : currentView === "distribution" ? (
            <DistributionDashboard />
          ) : (
            <div className="p-3.5 max-w-7xl mx-auto">
              <div className="mb-3">
                <h1 className="text-white text-2xl font-semibold mb-0.5 tracking-tight">Benvenuto, Marco</h1>
                <p className="text-[#8C8C8C] text-[13px] leading-relaxed">Ecco cosa succede nel tuo network professionale oggi.</p>
              </div>

              <div className="space-y-3.5">
                <section>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-white text-base font-semibold tracking-tight">Stanze Progetto Rilevanti</h2>
                    <button className="text-[#2ED47A] hover:text-[#26c06b] text-sm transition-all duration-200 hover:scale-[1.02]">
                      Vedi tutte →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                    <ProjectCard
                      title="L'Ultima Alba"
                      phase="Pre-produzione"
                      description="Un'epica storia post-apocalittica sulla via italiana basandosi sulle linee di un antico testo di letteratura..."
                      genre="Thriller Drammatico"
                      format="Lungometraggio"
                      budget={null}
                      raised={null}
                      progress={null}
                      status={null}
                      milestone="Maremosso Produzioni"
                      crewMembers={null}
                      isMember={false}
                    />
                    <ProjectCard
                      title="Echoes of Silence"
                      phase="Post-produzione"
                      description="Un cortometraggio che esplora il silenzio emotivo di una giovane donna che affronta il lutto attraverso l'arte della fotografia in bianco e nero."
                      genre="Drammatico"
                      format="Cortometraggio"
                      budget="€70.000"
                      raised="€30.000"
                      progress={43}
                      status="Finanziamento in Corso"
                      milestone="Luca Calderone"
                      crewMembers={28}
                      isMember={false}
                    />
                  </div>
                </section>

                <section>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-white text-base font-semibold tracking-tight">Call per Te</h2>
                    <button className="text-[#2ED47A] hover:text-[#26c06b] text-sm transition-all duration-200 hover:scale-[1.02]">
                      Vedi tutte →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                    <CallCard
                      company="Metropolis Film"
                      location="Roma"
                      role="Lungometraggio - Lettura Materiale"
                      type="Lungometraggio"
                      description="Lettura di lungometraggi drammatici. Richiesta solo sinossi di max 500 caratteri."
                      deadline="Scade tra 6 gg"
                    />
                    <CallCard
                      company="Marte Produzioni"
                      location="Milano"
                      role="Junior Script Editor - Posizione aperta"
                      type="Serie TV"
                      description="Cerchiamo uno Junior Script Editor con esperienza pregressa. Disponibile su Milano."
                      deadline="Scade tra 55 gg"
                    />
                  </div>
                </section>

                <section>
                  <FinancialTrends />
                </section>
              </div>
            </div>
          )}
        </ScrollArea>
      </div>

      <ActivitySidebar />
    </div>
  );
}
