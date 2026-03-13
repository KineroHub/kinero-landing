import { Search, Bell, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DashboardHeader() {
  return (
    <div className="border-b border-[rgba(255,255,255,0.1)] bg-[#111111] sticky top-0 z-10">
      <div className="flex items-center justify-between px-5 py-2.5">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2">
            <button className="text-white hover:text-[#2ED47A] transition-colors duration-200">
              <ChevronLeft size={18} />
            </button>
            <button className="text-white hover:text-[#2ED47A] transition-colors duration-200">
              <ChevronRight size={18} />
            </button>
          </div>
          
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8C8C8C]" size={16} />
            <Input 
              placeholder="Cerca stanze, utenti, call..." 
              className="pl-9 h-9 bg-[#1A1A1A] border-[rgba(255,255,255,0.1)] text-white placeholder:text-[#8C8C8C] text-sm"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#8C8C8C] hover:text-[#2ED47A] text-[10px] transition-colors duration-200">
              ⌘K
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button className="bg-[#2ED47A] hover:bg-[#26c06b] text-black font-medium transition-all duration-200 hover:scale-[1.02] h-9 text-sm">
            <Plus size={16} className="mr-1.5" />
            Nuova Stanza
          </Button>
          
          <button className="relative text-white hover:text-[#2ED47A] transition-colors duration-200">
            <Bell size={18} />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[#2ED47A] rounded-full"></span>
          </button>

          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-xs text-white tracking-tight">Luce Films</div>
              <div className="text-[10px] text-[#8C8C8C]">Società di Produzione</div>
            </div>
            <div className="w-9 h-9 rounded-full overflow-hidden bg-[#2ED47A]">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1485846234645-a62644f84728?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNvbXBhbnl8ZW58MXx8fHwxNzMzMTU4NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luce Films"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}