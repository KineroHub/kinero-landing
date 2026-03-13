import { MapPin, Clock } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CallCardProps {
  company: string;
  location: string;
  role: string;
  type: string;
  description: string;
  deadline: string;
}

export function CallCard({ company, location, role, type, description, deadline }: CallCardProps) {
  // Logo diversi per ogni azienda
  const companyLogo = company === "Metropolis Film" 
    ? "https://images.unsplash.com/photo-1618256506572-4c3a7082e4c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwc3R1ZGlvJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzczMTU4NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    : "https://images.unsplash.com/photo-1572018098513-8c5fa9a254cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHByb2R1Y3Rpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzczMTU4NzAzfDA&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 hover:border-[#2ED47A] transition-all duration-200">
      <div className="flex items-start gap-2.5 mb-2">
        <div className="w-10 h-10 bg-[#111111] rounded-md border border-[rgba(255,255,255,0.1)] overflow-hidden flex-shrink-0">
          <ImageWithFallback 
            src={companyLogo}
            alt={company}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-sm tracking-tight">{company}</h3>
          <div className="flex items-center gap-1 text-[#8C8C8C] text-[10px] mt-0.5">
            <MapPin size={10} />
            <span>{location}</span>
          </div>
        </div>

        <Badge className="bg-[rgba(46,212,122,0.15)] text-[#2ED47A] border-[#2ED47A] text-[10px] px-1.5 py-0 flex-shrink-0">
          {type}
        </Badge>
      </div>

      <h4 className="text-white text-[13px] font-medium mb-1.5 tracking-tight">{role}</h4>
      <p className="text-[#8C8C8C] text-[12px] leading-relaxed mb-2.5 line-clamp-2">{description}</p>

      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1 text-[#8C8C8C] text-[10px]">
          <Clock size={11} />
          <span>{deadline}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <Button 
          size="sm" 
          className="flex-1 bg-[#2ED47A] hover:bg-[#26c06b] text-black font-medium transition-all duration-200 hover:scale-[1.02] text-xs h-7"
        >
          Candidati
        </Button>
      </div>
    </div>
  );
}