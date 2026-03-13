import { DashboardSidebar } from "./DashboardSidebar";
import { X, FileText, Briefcase, Calendar, Film, MapPin, Euro, FileCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

export function CreateCall() {
  const [selectedType, setSelectedType] = useState<"lettura" | "posizione" | null>(null);

  return (
    <div className="flex h-screen bg-[#111111] overflow-hidden">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-[rgba(255,255,255,0.1)] bg-[#111111] px-5 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-white text-xl font-semibold tracking-tight">Crea Nuova Call</h1>
            <p className="text-[#8C8C8C] text-xs mt-0.5">Pubblica una call per trovare talenti o ricevere materiali</p>
          </div>
          <button className="text-[#8C8C8C] hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-5">
            
            {/* Tipo di Call - Card Selection */}
            <div className="mb-5">
              <label className="block text-white text-sm font-medium mb-3">
                Tipo di Call *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {/* Lettura Progetti */}
                <button
                  onClick={() => setSelectedType("lettura")}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                    selectedType === "lettura"
                      ? "border-[#2ED47A] bg-[rgba(46,212,122,0.05)]"
                      : "border-[rgba(255,255,255,0.1)] bg-[#1A1A1A] hover:border-[rgba(46,212,122,0.3)]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded ${selectedType === "lettura" ? "bg-[#2ED47A]" : "bg-[rgba(255,255,255,0.05)]"}`}>
                      <FileText size={20} className={selectedType === "lettura" ? "text-black" : "text-white"} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-sm mb-1">Lettura Progetti</h3>
                      <p className="text-[#8C8C8C] text-xs leading-relaxed">
                        Ricevi sceneggiature, trattamenti e materiali per valutazione
                      </p>
                    </div>
                  </div>
                </button>

                {/* Posizione Lavorativa */}
                <button
                  onClick={() => setSelectedType("posizione")}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                    selectedType === "posizione"
                      ? "border-[#2ED47A] bg-[rgba(46,212,122,0.05)]"
                      : "border-[rgba(255,255,255,0.1)] bg-[#1A1A1A] hover:border-[rgba(46,212,122,0.3)]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded ${selectedType === "posizione" ? "bg-[#2ED47A]" : "bg-[rgba(255,255,255,0.05)]"}`}>
                      <Briefcase size={20} className={selectedType === "posizione" ? "text-black" : "text-white"} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-sm mb-1">Posizione Lavorativa</h3>
                      <p className="text-[#8C8C8C] text-xs leading-relaxed">
                        Cerca professionisti per ruoli interni alla tua azienda
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Form Fields - Show only if type selected */}
            {selectedType && (
              <div className="space-y-4">
                
                {/* Titolo Call */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Titolo Call *
                  </label>
                  <Input 
                    placeholder={selectedType === "lettura" ? "Es. Lettura lungometraggi drammatici" : "Es. Script Editor - Progetti Serie TV"}
                    className="h-10 bg-[#1A1A1A] border-[rgba(255,255,255,0.1)] text-white placeholder:text-[#8C8C8C] text-sm focus:border-[#2ED47A]"
                  />
                </div>

                {/* Descrizione Call */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Descrizione Call *
                  </label>
                  <textarea 
                    placeholder={selectedType === "lettura" 
                      ? "Descrivi il tipo di progetti che stai cercando, lo stato di sviluppo preferito, e altre informazioni rilevanti..."
                      : "Descrivi il ruolo, le responsabilità, il contesto lavorativo e cosa offre la tua azienda..."
                    }
                    className="w-full h-28 px-3 py-2.5 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded text-white text-sm placeholder:text-[#8C8C8C] focus:border-[#2ED47A] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Date Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      <Calendar size={14} className="inline mr-1.5" />
                      Scadenza Candidature *
                    </label>
                    <Input 
                      type="date"
                      className="h-10 bg-[#1A1A1A] border-[rgba(255,255,255,0.1)] text-white text-sm focus:border-[#2ED47A]"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      <Calendar size={14} className="inline mr-1.5" />
                      Data Selezioni
                    </label>
                    <Input 
                      type="date"
                      className="h-10 bg-[#1A1A1A] border-[rgba(255,255,255,0.1)] text-white text-sm focus:border-[#2ED47A]"
                    />
                  </div>
                </div>

                {/* Conditional Fields - LETTURA PROGETTI */}
                {selectedType === "lettura" && (
                  <>
                    {/* Materiali Richiesti */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        <FileCheck size={14} className="inline mr-1.5" />
                        Materiali Richiesti *
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Logline</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Sinossi</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Soggetto</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Trattamento</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Sceneggiatura</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Pitch Deck</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded cursor-pointer hover:border-[rgba(46,212,122,0.3)] transition-colors">
                          <input type="checkbox" className="accent-[#2ED47A]" />
                          <span className="text-white text-sm">Moodboard</span>
                        </label>
                      </div>
                    </div>

                    {/* Formato Progetto */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        <Film size={14} className="inline mr-1.5" />
                        Formato Progetto *
                      </label>
                      <select className="w-full h-10 px-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded text-white text-sm focus:border-[#2ED47A] focus:outline-none transition-colors">
                        <option value="">Seleziona formato</option>
                        <option>Lungometraggio</option>
                        <option>Cortometraggio</option>
                        <option>Serie TV</option>
                        <option>Documentario</option>
                        <option>Web Series</option>
                      </select>
                    </div>

                    {/* Genere */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Genere Preferito
                      </label>
                      <select className="w-full h-10 px-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded text-white text-sm focus:border-[#2ED47A] focus:outline-none transition-colors">
                        <option value="">Tutti i generi</option>
                        <option>Drammatico</option>
                        <option>Commedia</option>
                        <option>Thriller</option>
                        <option>Horror</option>
                        <option>Fantascienza</option>
                        <option>Documentario</option>
                        <option>Sperimentale</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Conditional Fields - POSIZIONE LAVORATIVA */}
                {selectedType === "posizione" && (
                  <>
                    {/* Requisiti Richiesti */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Requisiti Richiesti *
                      </label>
                      <textarea 
                        placeholder="Es. Esperienza di almeno 2 anni nel settore, conoscenza software di editing, portfolio dimostrabile..."
                        className="w-full h-24 px-3 py-2.5 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded text-white text-sm placeholder:text-[#8C8C8C] focus:border-[#2ED47A] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Compenso e Contratto */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white text-sm font-medium mb-2">
                          <Euro size={14} className="inline mr-1.5" />
                          Compenso Mensile
                        </label>
                        <Input 
                          placeholder="Es. €2.500 - €3.500"
                          className="h-10 bg-[#1A1A1A] border-[rgba(255,255,255,0.1)] text-white placeholder:text-[#8C8C8C] text-sm focus:border-[#2ED47A]"
                        />
                      </div>
                      <div>
                        <label className="block text-white text-sm font-medium mb-2">
                          Tipo di Contratto *
                        </label>
                        <select className="w-full h-10 px-3 bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded text-white text-sm focus:border-[#2ED47A] focus:outline-none transition-colors">
                          <option value="">Seleziona tipo</option>
                          <option>Tempo Indeterminato</option>
                          <option>Tempo Determinato</option>
                          <option>Partita IVA</option>
                          <option>Collaborazione</option>
                          <option>Stage/Tirocinio</option>
                        </select>
                      </div>
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        <MapPin size={14} className="inline mr-1.5" />
                        Location *
                      </label>
                      <Input 
                        placeholder="Es. Roma, Milano, Remoto"
                        className="h-10 bg-[#1A1A1A] border-[rgba(255,255,255,0.1)] text-white placeholder:text-[#8C8C8C] text-sm focus:border-[#2ED47A]"
                      />
                    </div>
                  </>
                )}

                {/* Footer Actions */}
                <div className="flex items-center justify-between pt-5 mt-5 border-t border-[rgba(255,255,255,0.1)]">
                  <div className="text-xs text-[#8C8C8C]">
                    * Campi obbligatori
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="border-[rgba(255,255,255,0.1)] text-white hover:bg-[#1A1A1A] h-9 px-5">
                      Salva Bozza
                    </Button>
                    <Button className="bg-[#2ED47A] hover:bg-[#26c06b] text-black font-medium h-9 px-5">
                      Pubblica Call
                    </Button>
                  </div>
                </div>

              </div>
            )}

            {/* Empty State - No type selected */}
            {!selectedType && (
              <div className="py-12 text-center">
                <div className="text-[#8C8C8C] text-sm">
                  Seleziona il tipo di call per continuare
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}