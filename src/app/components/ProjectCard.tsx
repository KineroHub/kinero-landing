import { ExternalLink, Users } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";

interface ProjectCardProps {
  title: string;
  phase: string;
  description: string;
  genre: string;
  format: string;
  budget: string | null;
  raised: string | null;
  progress: number | null;
  status: string | null;
  milestone: string;
  crewMembers: number | null;
  isMember: boolean;
}

export function ProjectCard({
  title,
  phase,
  description,
  genre,
  format,
  budget,
  raised,
  progress,
  status,
  milestone,
  crewMembers,
  isMember
}: ProjectCardProps) {
  return (
    <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 hover:border-[#2ED47A] transition-all duration-200 group">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex items-center gap-1.5">
              <div className="text-[#8C8C8C] text-[9px] uppercase tracking-wider">FASE</div>
              <Badge className="bg-[rgba(46,212,122,0.15)] text-[#2ED47A] border-[#2ED47A] text-[10px] px-1.5 py-0">
                {phase}
              </Badge>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="text-[#8C8C8C] text-[9px] uppercase tracking-wider">OWNER</div>
              <span className="text-[10px] text-white font-medium">{milestone}</span>
            </div>
          </div>
          <h3 className="text-white font-semibold text-base tracking-tight mt-1">{title}</h3>
        </div>
        <button className="text-[#8C8C8C] hover:text-[#2ED47A] transition-all duration-200 opacity-0 group-hover:opacity-100">
          <ExternalLink size={16} />
        </button>
      </div>

      <p className="text-[#8C8C8C] text-[12px] leading-relaxed mb-2.5 line-clamp-2">{description}</p>

      <div className="flex gap-2 mb-2.5">
        <Badge variant="outline" className="text-[10px] border-[rgba(255,255,255,0.2)] text-gray-300">
          {genre}
        </Badge>
        <Badge variant="outline" className="text-[10px] border-[rgba(255,255,255,0.2)] text-gray-300">
          {format}
        </Badge>
      </div>

      <div className="space-y-2">
        {budget && raised && (
          <div className="flex justify-between text-sm">
            <div>
              <div className="text-[#8C8C8C] text-[10px] mb-0.5">Budget Totale</div>
              <div className="text-white font-semibold text-sm">{budget}</div>
            </div>
            <div className="text-right">
              <div className="text-[#8C8C8C] text-[10px] mb-0.5">Finanziamento Raccolto</div>
              <div className="text-[#2ED47A] font-semibold text-sm">{raised}</div>
            </div>
          </div>
        )}

        {status && progress !== null && (
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-[#8C8C8C]">
              <span>{status}</span>
              <span>{progress}%</span>
            </div>
            <Progress 
              value={progress} 
              className="h-1.5 bg-[#111111]" 
              indicatorClassName="bg-[#2ED47A]"
            />
          </div>
        )}

        {crewMembers !== null && (
          <div className="flex items-center gap-1 pt-0.5">
            <Users size={12} className="text-[#8C8C8C]" />
            <span className="text-[#8C8C8C] text-[10px]">Crew</span>
            <span className="text-white text-[10px] font-medium">{crewMembers} membri</span>
          </div>
        )}

        <div className="flex gap-2 pt-0.5">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 bg-[#111111] hover:bg-[#1A1A1A] border-[#2ED47A] text-[#2ED47A] font-medium transition-all duration-200 hover:scale-[1.02] text-xs h-7"
          >
            {isMember ? "Apri stanza" : "Richiedi accesso"}
          </Button>
        </div>
      </div>
    </div>
  );
}