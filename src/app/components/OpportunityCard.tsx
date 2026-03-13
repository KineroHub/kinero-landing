import { Building2, Calendar, Euro, ExternalLink } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface OpportunityCardProps {
  type: string;
  entity: string;
  title: string;
  description: string;
  deadline: string;
  funding: string;
}

export function OpportunityCard({
  type,
  entity,
  title,
  description,
  deadline,
  funding
}: OpportunityCardProps) {
  return (
    <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 hover:border-[#2ED47A] transition-all duration-200 group">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-[#8C8C8C] text-[9px] uppercase tracking-wider">TIPO</div>
            <Badge variant="outline" className="text-[10px] border-[rgba(255,255,255,0.3)] text-gray-300 px-1.5 py-0">
              {type}
            </Badge>
          </div>
          <div className="flex items-center gap-1.5 mb-1">
            <Building2 size={12} className="text-[#8C8C8C]" />
            <span className="text-[#8C8C8C] text-[11px]">{entity}</span>
          </div>
          <h3 className="text-white font-semibold text-base tracking-tight mt-1">{title}</h3>
        </div>
        <button className="text-[#8C8C8C] hover:text-[#2ED47A] transition-all duration-200 opacity-0 group-hover:opacity-100">
          <ExternalLink size={16} />
        </button>
      </div>

      <p className="text-[#8C8C8C] text-[12px] leading-relaxed mb-3">{description}</p>

      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Calendar size={11} className="text-[#8C8C8C]" />
            <span className="text-[#8C8C8C] text-[10px]">Scadenza</span>
          </div>
          <span className="text-white text-[11px] font-medium">{deadline}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Euro size={11} className="text-[#2ED47A]" />
            <span className="text-[#8C8C8C] text-[10px]">Finanziamento</span>
          </div>
          <span className="text-[#2ED47A] text-[11px] font-semibold">{funding}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 bg-[#111111] hover:bg-[#1A1A1A] border-[#2ED47A] text-[#2ED47A] font-medium transition-all duration-200 hover:scale-[1.02] text-xs h-7"
        >
          Scopri dettagli
        </Button>
      </div>
    </div>
  );
}
