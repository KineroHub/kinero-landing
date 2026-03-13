import { Star } from "lucide-react";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ActivitySidebar() {
  return (
    <div className="w-80 bg-[#111111] border-l border-[rgba(255,255,255,0.1)] p-4 space-y-3 overflow-y-auto h-screen">
      <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3">
        <h3 className="text-white font-semibold mb-2.5 text-xs uppercase tracking-wider">LA TUA ATTIVITÀ</h3>
        
        <div className="space-y-2.5">
          <div className="bg-[#111111] rounded-lg p-2 border border-[rgba(255,255,255,0.05)]">
            <div className="text-2xl font-bold text-white mb-0.5 tracking-tight">12</div>
            <div className="text-[11px] text-[#8C8C8C]">Candidature Inviate</div>
          </div>

          <div className="bg-[#111111] rounded-lg p-2 border border-[rgba(255,255,255,0.05)]">
            <div className="text-2xl font-bold text-white mb-0.5 tracking-tight">3</div>
            <div className="text-[11px] text-[#8C8C8C]">Stanze Progetto Attive</div>
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3">
        <h3 className="text-white font-semibold mb-1.5 text-sm tracking-tight">Affidabilità</h3>
        <div className="flex items-end justify-between mb-1.5">
          <span className="text-xl font-bold text-[#2ED47A] tracking-tight">86%</span>
          <span className="text-[10px] text-[#8C8C8C]">Profilo eccellente</span>
        </div>
        <Progress 
          value={86} 
          className="h-1.5 bg-[#111111]" 
          indicatorClassName="bg-[#2ED47A]"
        />
      </div>

      <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-white font-semibold text-xs uppercase tracking-wider">PROFESSIONISTI SUGGERITI</h3>
          <button className="text-[#2ED47A] hover:text-[#26c06b] transition-colors duration-200">
            <Star size={14} />
          </button>
        </div>
        
        <div className="space-y-2">
          <ProfessionalItem 
            name="Marco Bianchi"
            role="Sceneggiatore"
            rating={4.9}
            image="https://images.unsplash.com/photo-1739296385104-f9e3087897f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmaWxtbWFrZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMxMTUyODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          />
          <ProfessionalItem 
            name="Laura Verdi"
            role="Produttore Esecutivo"
            rating={4.8}
            image="https://images.unsplash.com/photo-1677706678623-c417a272c92a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRpcmVjdG9yJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczMTU4NDg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          />
          <ProfessionalItem 
            name="Davide Neri"
            role="DOP"
            rating={4.8}
            image="https://images.unsplash.com/photo-1768885511762-4f8a888b0a6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0b2dyYXBoZXIlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczMTU4NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          />
        </div>

        <button className="text-[#2ED47A] hover:text-[#26c06b] text-xs mt-2.5 w-full text-center transition-colors duration-200">
          Vedi tutti i suggeriti
        </button>
      </div>

      <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3">
        <h3 className="text-white font-semibold mb-2.5 text-xs uppercase tracking-wider">NOTIFICHE RECENTI</h3>
        
        <div className="space-y-2">
          <NotificationItem 
            title="Invito alla Stanza Progetto 'Amore Perduto'."
            time="2 min fa"
            badge="invito"
          />
          <NotificationItem 
            title="Il tuo progetto è stato selezionato nella call 'Lungometraggio Comedy' di Uranio Produzioni."
            time="15 min fa"
          />
          <NotificationItem 
            title="Giada Chiarelli vuole condividere i contatti con te."
            time="1 ora fa"
          />
        </div>
      </div>
    </div>
  );
}

function ProfessionalItem({ 
  name, 
  role, 
  rating,
  image 
}: { 
  name: string; 
  role: string; 
  rating: number;
  image: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-[#2ED47A]">
          <ImageWithFallback 
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="text-white text-xs tracking-tight">{name}</div>
          <div className="text-[#8C8C8C] text-[10px]">{role}</div>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Star size={10} className="fill-[#2ED47A] text-[#2ED47A]" />
        <span className="text-white text-xs">{rating}</span>
      </div>
    </div>
  );
}

function NotificationItem({ 
  title, 
  time,
  badge
}: { 
  title: string; 
  time: string;
  badge?: string;
}) {
  return (
    <div className="pb-2.5 border-b border-[rgba(255,255,255,0.05)] last:border-0">
      <p className="text-gray-300 text-xs mb-1 leading-relaxed">{title}</p>
      <div className="flex items-center justify-between">
        <span className="text-[#8C8C8C] text-[10px]">{time}</span>
        {badge && (
          <span className="text-[#2ED47A] text-[10px] bg-[rgba(46,212,122,0.15)] px-1.5 py-0.5 rounded">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}