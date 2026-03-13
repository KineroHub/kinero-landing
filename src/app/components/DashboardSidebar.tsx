import { ChevronDown, ChevronRight, LayoutDashboard, Folder, Briefcase, Bell, Users, Building2, GraduationCap, MessageCircle, Star, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";

export function DashboardSidebar() {
  const [filtriExpanded, setFiltriExpanded] = useState(true);
  const [stanzeExpanded, setStanzeExpanded] = useState(false);
  const [callExpanded, setCallExpanded] = useState(false);
  const [utentiExpanded, setUtentiExpanded] = useState(false);

  return (
    <div className="w-64 bg-[#111111] border-r border-[rgba(255,255,255,0.1)] flex flex-col h-screen">
      <div className="p-4 border-b border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#2ED47A] rounded flex items-center justify-center">
            <span className="text-black font-bold text-lg">K</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">KINERO</span>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <nav className="p-4 space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
          <NavItem icon={<Folder size={18} />} label="Stanze Progetto" />
          <NavItem icon={<Briefcase size={18} />} label="Call" />
          <NavItem icon={<Bell size={18} />} label="Notifiche & Inviti" badge="3" />
          <NavItem icon={<Users size={18} />} label="Investitori" />
          <NavItem icon={<Building2 size={18} />} label="Aziende" />
          <NavItem icon={<Users size={18} />} label="Professionisti" />
          <NavItem icon={<GraduationCap size={18} />} label="Accademie" />
          <NavItem icon={<Building2 size={18} />} label="Esercenti" />
          <NavItem icon={<MessageCircle size={18} />} label="Journal" />
          
          <div className="pt-6 space-y-2">
            {/* FILTRI Section */}
            <button
              onClick={() => setFiltriExpanded(!filtriExpanded)}
              className="flex items-center justify-between w-full text-gray-400 hover:text-[#2ED47A] transition-colors py-2 px-2 rounded"
            >
              <span className="text-xs font-semibold tracking-wider uppercase">FILTRI</span>
              {filtriExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            
            {filtriExpanded && (
              <div className="space-y-2 pl-2">
                {/* Stanze */}
                <FilterSubSection
                  title="Stanza"
                  expanded={stanzeExpanded}
                  onToggle={() => setStanzeExpanded(!stanzeExpanded)}
                >
                  <FilterOption label="Tipologia Progetto" />
                  <FilterOption label="Fase Progetto" />
                </FilterSubSection>

                {/* Call */}
                <FilterSubSection
                  title="Call"
                  expanded={callExpanded}
                  onToggle={() => setCallExpanded(!callExpanded)}
                >
                  <FilterOption label="Tipologia Call" />
                  <FilterOption label="Deadline" />
                </FilterSubSection>

                {/* Utenti */}
                <FilterSubSection
                  title="Utenti"
                  expanded={utentiExpanded}
                  onToggle={() => setUtentiExpanded(!utentiExpanded)}
                >
                  <FilterOption label="Tipologia Utente" />
                  <FilterOption label="Luogo" />
                </FilterSubSection>

                <button className="w-full text-left text-[#2ED47A] hover:text-[#26c06b] transition-colors py-2 px-2 rounded text-sm">
                  Scopri Filtri Avanzati →
                </button>
              </div>
            )}
          </div>
        </nav>
      </ScrollArea>

      <div className="p-4 border-t border-[rgba(255,255,255,0.1)] space-y-2">
        <NavItem icon={<Star size={18} />} label="Preferiti" />
        <NavItem icon={<Settings size={18} />} label="Impostazioni" />
      </div>
    </div>
  );
}

function FilterSubSection({ 
  title, 
  expanded, 
  onToggle,
  children
}: { 
  title: string; 
  expanded: boolean; 
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-white hover:text-[#2ED47A] transition-colors py-1.5 px-2 rounded text-sm"
      >
        <span>{title}</span>
        {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      
      {expanded && (
        <div className="mt-1 pl-3 space-y-1">
          {children}
        </div>
      )}
    </div>
  );
}

function FilterOption({ label }: { label: string }) {
  return (
    <button className="w-full text-left text-gray-400 hover:text-white transition-colors py-1 px-2 rounded text-xs">
      {label}
    </button>
  );
}

function FilterSection({ 
  title, 
  expanded, 
  onToggle 
}: { 
  title: string; 
  expanded: boolean; 
  onToggle: () => void;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-white hover:text-[#2ED47A] transition-colors py-2 px-2 rounded"
      >
        <span className="text-sm font-medium">{title}</span>
        {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      
      {expanded && (
        <div className="mt-2 pl-4 pr-2 py-2 bg-[rgba(46,212,122,0.05)] rounded">
          <p className="text-xs text-gray-400">Nessun filtro attivo</p>
        </div>
      )}
    </div>
  );
}

function NavItem({ 
  icon, 
  label, 
  active = false, 
  badge 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  badge?: string;
}) {
  return (
    <button
      className={`flex items-center justify-between w-full px-3 py-2 rounded transition-all duration-200 ${
        active 
          ? 'bg-[#2ED47A] text-black font-medium' 
          : 'text-white hover:bg-[rgba(255,255,255,0.05)]'
      }`}
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      {badge && (
        <span className={`text-xs px-2 py-0.5 rounded ${
          active ? 'bg-black text-[#2ED47A]' : 'bg-[#2ED47A] text-black'
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}