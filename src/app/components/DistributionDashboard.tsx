import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardHeader } from "./DashboardHeader";
import { ActivitySidebar } from "./ActivitySidebar";
import { ProjectCard } from "./ProjectCard";
import { TalentCard } from "./TalentCard";
import { OpportunityCard } from "./OpportunityCard";
import { ScrollArea } from "./ui/scroll-area";

export function DistributionDashboard() {
  const projectsInProduction = [
    {
      title: "Il Silenzio delle Ombre",
      phase: "Pre-produzione",
      description: "Thriller psicologico ambientato nella Roma contemporanea. Una storia di suspense che esplora i confini della percezione umana.",
      genre: "Thriller",
      format: "Lungometraggio",
      budget: "€850.000",
      raised: "€365.000",
      progress: 43,
      status: "Finanziamento in Corso",
      milestone: "Luce Films",
      crewMembers: 24,
      isMember: true
    },
    {
      title: "Frammenti di Luce",
      phase: "Produzione",
      description: "Dramma intimista che racconta tre storie intrecciate di persone che cercano la loro identità nella Milano moderna.",
      genre: "Drammatico",
      format: "Lungometraggio",
      budget: "€1.200.000",
      raised: "€1.200.000",
      progress: 100,
      status: "In riprese - Giorno 18/45",
      milestone: "Luce Films",
      crewMembers: 67,
      isMember: true
    }
  ];

  const emergingTalents = [
    {
      name: "Sofia Martini",
      role: "Regista",
      location: "Milano",
      specialization: "Cinema d'autore",
      portfolio: "3 cortometraggi, 1 lungometraggio",
      awards: "Vincitrice Torino Film Festival 2025",
      availability: "In cerca di rappresentanza"
    },
    {
      name: "Alessandro Neri",
      role: "Direttore della Fotografia",
      location: "Roma",
      specialization: "Cinematografia naturalistica",
      portfolio: "12 progetti, 2 documentari feature",
      awards: "Nomination David di Donatello 2025",
      availability: "Disponibile per nuovi progetti"
    }
  ];

  const partnerships = [
    {
      type: "Film Commission",
      entity: "Lazio Film Commission",
      title: "Bando Produzioni Audiovisive 2026",
      description: "Contributi a fondo perduto fino a €200.000 per produzioni che utilizzano location nel Lazio.",
      deadline: "Scade tra 32 gg",
      funding: "€200.000 max"
    },
    {
      type: "Accademia",
      entity: "Centro Sperimentale di Cinematografia",
      title: "Partnership Progetti Diploma",
      description: "Opportunità di co-produzione con progetti finali degli studenti del triennio di regia.",
      deadline: "Scade tra 67 gg",
      funding: "Co-produzione"
    }
  ];

  return (
    <div className="flex h-screen bg-[#111111] overflow-hidden">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        
        <ScrollArea className="flex-1">
          <div className="p-3.5 max-w-7xl mx-auto">
            <div className="mb-3">
              <h1 className="text-white text-2xl font-semibold mb-0.5 tracking-tight">Benvenuto, Luce Films</h1>
              <p className="text-[#8C8C8C] text-[13px] leading-relaxed">I tuoi progetti in produzione e opportunità di sviluppo per la tua società.</p>
            </div>

            <div className="space-y-3.5">
              {/* I Nostri Progetti */}
              <section>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-white text-base font-semibold tracking-tight">I Nostri Progetti</h2>
                  <button className="text-[#2ED47A] hover:text-[#26c06b] text-sm transition-all duration-200 hover:scale-[1.02]">
                    Vedi tutti →
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                  {projectsInProduction.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                  ))}
                </div>
              </section>

              {/* Talenti Emergenti */}
              <section>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-white text-base font-semibold tracking-tight">Talenti Emergenti</h2>
                  <button className="text-[#2ED47A] hover:text-[#26c06b] text-sm transition-all duration-200 hover:scale-[1.02]">
                    Vedi tutti →
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                  {emergingTalents.map((talent, index) => (
                    <TalentCard key={index} {...talent} />
                  ))}
                </div>
              </section>

              {/* Opportunità Partnership */}
              <section>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-white text-base font-semibold tracking-tight">Opportunità Partnership</h2>
                  <button className="text-[#2ED47A] hover:text-[#26c06b] text-sm transition-all duration-200 hover:scale-[1.02]">
                    Vedi tutte →
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                  {partnerships.map((opportunity, index) => (
                    <OpportunityCard key={index} {...opportunity} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </ScrollArea>
      </div>

      <ActivitySidebar />
    </div>
  );
}