import { MapPin, Award, Briefcase, ExternalLink } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface TalentCardProps {
  name: string;
  role: string;
  location: string;
  specialization: string;
  portfolio: string;
  awards: string;
  availability: string;
}

export function TalentCard({
  name,
  role,
  location,
  specialization,
  portfolio,
  awards,
  availability
}: TalentCardProps) {
  return (
    <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 hover:border-[#2ED47A] transition-all duration-200 group">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-[#8C8C8C] text-[9px] uppercase tracking-wider">PROFESSIONISTA</div>
            <Badge className="bg-[rgba(46,212,122,0.15)] text-[#2ED47A] border-[#2ED47A] text-[10px] px-1.5 py-0">
              {role}
            </Badge>
          </div>
          <h3 className="text-white font-semibold text-base tracking-tight mt-1">{name}</h3>
        </div>
        <button className="text-[#8C8C8C] hover:text-[#2ED47A] transition-all duration-200 opacity-0 group-hover:opacity-100">
          <ExternalLink size={16} />
        </button>
      </div>

      <div className="flex items-center gap-1.5 mb-2">
        <MapPin size={11} className="text-[#8C8C8C]" />
        <span className="text-[#8C8C8C] text-[11px]">{location}</span>
        <span className="text-[#8C8C8C] text-[11px]">•</span>
        <span className="text-[#8C8C8C] text-[11px]">{specialization}</span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-start gap-1.5">
          <Briefcase size={11} className="text-[#8C8C8C] mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-[#8C8C8C] text-[10px] mb-0.5">Portfolio</div>
            <div className="text-white text-[11px]">{portfolio}</div>
          </div>
        </div>

        <div className="flex items-start gap-1.5">
          <Award size={11} className="text-[#2ED47A] mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-[#8C8C8C] text-[10px] mb-0.5">Riconoscimenti</div>
            <div className="text-white text-[11px]">{awards}</div>
          </div>
        </div>
      </div>

      <div className="mb-2.5">
        <Badge variant="outline" className="text-[10px] border-[#2ED47A] text-[#2ED47A] bg-[rgba(46,212,122,0.05)]">
          {availability}
        </Badge>
      </div>

      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 bg-[#111111] hover:bg-[#1A1A1A] border-[#2ED47A] text-[#2ED47A] font-medium transition-all duration-200 hover:scale-[1.02] text-xs h-7"
        >
          Vedi profilo completo
        </Button>
      </div>
    </div>
  );
}
