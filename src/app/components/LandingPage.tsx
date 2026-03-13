import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import { ArrowRight, Play, Users, Briefcase, Video, TrendingUp, Sparkles, Network, Fingerprint, CodeXml, X, CheckCircle2 } from "lucide-react";

export function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedPillar, setExpandedPillar] = useState<string | null>(null);
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({
    email: '',
    nome: '',
    cognome: '',
    professione: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    
    // Google Apps Script URL
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxsM27jINibClD68EWEKg1ogVPwPirdD_uEKz8Od6Y8mnn2I8NNABm3ytI2tfQ635YySw/exec';
    
    // Build URL manually with parameters
    const url = `${SCRIPT_URL}?email=${encodeURIComponent(formData.email)}&nome=${encodeURIComponent(formData.nome)}&cognome=${encodeURIComponent(formData.cognome)}&professione=${encodeURIComponent(formData.professione)}`;
    
    // Use Image trick - most reliable cross-origin method
    const img = new Image();
    img.src = url;
    
    // Show success immediately
    setTimeout(() => {
      setFormState('success');
      setFormData({
        email: '',
        nome: '',
        cognome: '',
        professione: ''
      });
    }, 1000);
  };
  return (
    <div className="min-h-screen bg-[#111111] text-white selection:bg-[#2ED47A] selection:text-black font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#111111]/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center group">
              <img src="/kinero-logo.png" alt="Kinero Logo" className="h-6 w-auto group-hover:scale-105 transition-transform duration-300" />
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-[#2ED47A] transition-colors duration-300 flex items-center gap-2"
            >
              PRE ISCRIVITI ORA
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center pt-20 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent z-10" />
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1640218398181-1d21cecad476?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwY2luZW1hdGljJTIwZmlsbSUyMGNhbWVyYSUyMHNldHxlbnwxfHx8fDE3NzMyNDY2ODF8MA&ixlib=rb-4.1.0&q=80&w=2000"
            alt="Cinematic Camera"
            className="w-full h-full object-cover object-right opacity-40 grayscale-[30%]"
          />
        </div>

        <div className="relative z-20 max-w-[1440px] mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-[#2ED47A] animate-pulse" />
              <span className="text-xs font-medium text-[#8C8C8C] tracking-wide uppercase">
                WE ARE KINERO
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-bold tracking-tighter text-white leading-[1.05] mb-8"
            >
              Connettiamo il mondo <br />
              <span className="text-[#8C8C8C]">dell'intero settore audiovisivo.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[#8C8C8C] leading-relaxed mb-10 max-w-xl font-normal"
            >
              Un ecosistema digitale progettato per professionisti, aziende e investitori. Networking mirato e matching finanziario per accelerare i tuoi progetti.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 rounded-full bg-[#2ED47A] text-black text-base font-semibold hover:bg-[#26c06b] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center min-w-[160px]"
              >
                PRE ISCRIVITI ORA
              </button>
              <div className="px-8 py-4 rounded-full bg-white text-black text-base font-semibold flex items-center gap-3">
                VERSIONE BETA IN ARRIVO
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        >
          <span className="text-[10px] text-[#8C8C8C] uppercase tracking-[0.2em] font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#8C8C8C] to-transparent" />
        </motion.div>
      </section>

      {/* Target Audiences Grid */}
      <section className="py-32 relative bg-[#0a0a0a] border-y border-white/[0.05]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="mb-20 max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Una piattaforma, <br/>
              <span className="text-[#8C8C8C]">quattro pilastri.</span>
            </h2>
            <p className="text-[#8C8C8C] text-lg font-normal leading-relaxed">
              Il nostro ecosistema è modellato sulle esigenze specifiche dei player 
              che muovono l'industria audiovisiva. Dalla prima idea alla sala.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 'autori',
                title: 'Autori & Creativi',
                icon: Fingerprint,
                image: "https://images.unsplash.com/photo-1735892778357-57a6a56729d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzY3JlZW53cml0ZXIlMjB3cml0aW5nJTIwZGFya3xlbnwxfHx8fDE3NzMyNDkzOTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
                desc: "Trova collaboratori, dai vita ai tuoi progetti e gestiscili con semplicità, presenta i tuoi progetti alle società di produzione in modo ordinato e meritocratico, costruisci il tuo portfolio in un ambiente tutelato.",
                roles: "Registi, sceneggiatori, autori.",
              },
              {
                id: 'talent',
                title: 'Talent & Professionisti',
                icon: Briefcase,
                image: "https://images.unsplash.com/photo-1691491918178-8a2e68b44919?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0b2dyYXBoZXIlMjBwb3J0cmFpdCUyMGRhcmslMjBzdHVkaW98ZW58MXx8fHwxNzczMjUwMDE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
                desc: "Accedi a call per posizioni lavorative, partecipa ai progetti, crea un profilo professionale dettagliato ed entra nel network digitale.",
                roles: "Attrici e attori, story editor, script editor, showrunner, aiuti registi, segretari di edizione, producer, produttori esecutivi, line producer, associate producer, co-producer, direttori di produzione, assistenti di produzione, production manager, location manager, location scout, casting director, casting assistant, direttori della fotografia, operatori di macchina, camera operator, focus puller, camera assistant, data manager, gaffer, best boy, elettricisti, macchinisti, key grip, grip, scenografi, production designer, art director, props master, costumisti, truccatori, make-up artist, hair stylist, fonici di presa diretta, microfonisti, sound designer, montatori, colorist, VFX artist, storyboard artist, compositori, sound editor, sound mixer, sales agent.",
              },
              {
                id: 'aziende',
                title: 'Aziende',
                icon: Video,
                image: "https://images.unsplash.com/photo-1575956011521-4d7f5cf0b18e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGFraW5nJTIwaGFuZHMlMjBkYXJrJTIwbW9kZXJufGVufDF8fHx8MTc3MzI1MDAxOXww&ixlib=rb-4.1.0&q=80&w=1080",
                desc: "Gestisci call, progetti, scopri nuovi talenti e nuove potenziali collaborazioni, riduci il carico di lavoro e presenta i tuoi progetti a investitori privati verificati.",
                roles: "Società di produzione, società di distribuzione, agenzie (attori, pubblicitarie, casting, ufficio stampa, press agent), accademie e scuole di cinema, istituzioni (film commission, enti culturali), esercenti.",
              },
              {
                id: 'investitori',
                title: 'Investitori',
                icon: TrendingUp,
                image: "https://images.unsplash.com/photo-1670383050616-682df7d57b22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGludmVzdG9yJTIwbWVldGluZyUyMG1vZGVybiUyMGRhcmt8ZW58MXx8fHwxNzczMjQ5Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
                desc: "Analizza i trend del settore, scopri nuove opportunità e potenziali collaborazioni, diversificando i tuoi investimenti.",
                roles: "Business Angels, Venture Capital, Istituti di Credito, Fondi Privati, Brand per Product Placement.",
              }
            ].map((pillar) => (
              <div key={pillar.id} className="group relative rounded-2xl bg-[#1A1A1A] border border-white/[0.05] overflow-hidden hover:border-[#2ED47A]/30 transition-all duration-500 flex flex-col h-[500px]">
                <AnimatePresence mode="wait">
                  {expandedPillar === pillar.id ? (
                    <motion.div 
                      key="expanded"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="p-6 relative z-20 flex-1 flex flex-col bg-[#1A1A1A] h-full overflow-y-auto custom-scrollbar"
                    >
                      <div className="flex items-center justify-between mb-6 shrink-0">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/[0.03] flex items-center justify-center text-[#2ED47A]">
                            <pillar.icon className="w-4 h-4" />
                          </div>
                          <h3 className="font-display text-lg font-bold">{pillar.title}</h3>
                        </div>
                        <button 
                          onClick={() => setExpandedPillar(null)} 
                          className="text-[#8C8C8C] hover:text-white transition-colors p-1 shrink-0"
                        >
                          <X className="w-5 h-5"/>
                        </button>
                      </div>

                      <div className="space-y-4 flex-1 pb-4">
                        <div>
                          <h4 className="text-xs font-semibold text-[#2ED47A] uppercase tracking-wider mb-2">Chi Sono</h4>
                          <p className="text-sm text-[#8C8C8C] leading-relaxed break-words">{pillar.roles}</p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => setExpandedPillar(pillar.id)}
                      className="flex flex-col h-full absolute inset-0 cursor-pointer"
                    >
                      <div className="h-44 relative overflow-hidden shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent z-10" />
                        <img 
                          src={pillar.image} 
                          alt={pillar.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[50%]"
                        />
                      </div>
                      <div className="p-5 md:p-6 relative z-20 flex-1 flex flex-col bg-[#1A1A1A]">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/[0.03] flex items-center justify-center mb-3 md:mb-4 text-[#2ED47A] shrink-0">
                          <pillar.icon className="w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        <h3 className="font-display text-lg md:text-xl font-bold mb-2 shrink-0">{pillar.title}</h3>
                        <p className="text-[#8C8C8C] text-[13px] md:text-sm leading-relaxed flex-1 font-medium">
                          {pillar.desc}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2ED47A]/[0.02] rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-[1440px] mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Oltre il semplice networking. <br/>
              <span className="text-[#8C8C8C]">Una dashboard operativa.</span>
            </h2>
            <p className="text-[#8C8C8C] text-lg max-w-2xl mx-auto font-normal leading-relaxed">
              Kinero è il tuo nuovo strumento di lavoro per l'audiovisivo. 
              Dallo sviluppo alla distribuzione, ti permette di organizzare i tuoi progetti in modo più efficiente e di accelerare l'incontro tra creatività e finanziamento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors">
              <Network className="w-8 h-8 text-[#2ED47A] mb-6" />
              <h4 className="font-display text-xl font-bold mb-3">Matchmaking Algoritmico</h4>
              <p className="text-[#8C8C8C] text-sm leading-relaxed">
                Il nostro motore suggerisce progetti e professionisti basandosi su competenze, budget, genere e disponibilità geografica. Meno tempo a cercare, più tempo per creare.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors">
              <CodeXml className="w-8 h-8 text-[#2ED47A] mb-6" />
              <h4 className="font-display text-xl font-bold mb-3">Gestione dei tuoi progetti</h4>
              <p className="text-[#8C8C8C] text-sm leading-relaxed">
                Crea, monitora, gestisci e finalizza i tuoi progetti. Che tu stia cercando una sceneggiatura, un professionista, un talento, un investitore o un partner, Kinero centralizza tutti i processi di tutta la filiera.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors">
              <TrendingUp className="w-8 h-8 text-[#2ED47A] mb-6" />
              <h4 className="font-display text-xl font-bold mb-3">Analisi Finanziaria</h4>
              <p className="text-[#8C8C8C] text-sm leading-relaxed">
                Strumenti dedicati per velocizzare la ricerca di partner privati, visualizzare l'avanzamento dei fondi, le metriche di distribuzione attese e la ripartizione del budget per rendere sicuro e trasparente l'investimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-white/[0.05] bg-[#111111]">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-b from-[#1A1A1A] to-[#111111] border border-white/[0.08] rounded-3xl p-12 md:p-20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#2ED47A]/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2ED47A]/10 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <Sparkles className="w-10 h-10 text-[#2ED47A] mx-auto mb-6" />
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white">
                Pronto a far decollare <br /> il tuo prossimo progetto?
              </h2>
              <p className="text-[#8C8C8C] text-lg mb-10 font-normal">
                Unisciti ai tanti professionisti, autori e società di produzione 
                che stanno ridefinendo l'industria cinematografica.
              </p>
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 rounded-full bg-white text-black text-base font-semibold hover:bg-[#2ED47A] hover:scale-[1.02] transition-all duration-300 inline-flex items-center gap-2"
              >
                PRE ISCRIVITI ORA
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="py-12 border-t border-white/[0.05] bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center group cursor-pointer">
            <img src="/kinero-logo.png" alt="Kinero Logo" className="h-5 w-auto group-hover:scale-105 transition-transform duration-300 opacity-80" />
          </div>
          
          <div className="flex items-center gap-8 text-sm text-[#8C8C8C]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="mailto:hello@kinero.io" className="hover:text-white transition-colors">Contatti</a>
          </div>
          
          <div className="text-sm text-[#555555]">
            © {new Date().getFullYear()} Kinero Ecosystem. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Pre-iscrizione Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#111111] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl shadow-black/50"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/[0.05]">
                <h3 className="font-display text-xl font-bold">Unisciti a Kinero</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-[#8C8C8C] hover:text-white transition-colors rounded-full hover:bg-white/[0.05]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                {formState === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="w-16 h-16 bg-[#2ED47A]/10 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-8 h-8 text-[#2ED47A]" />
                    </div>
                    <h4 className="font-display text-2xl font-bold mb-3">Pre-iscrizione Completata</h4>
                    <p className="text-[#8C8C8C] mb-8">
                      Grazie! Ti contatteremo non appena la versione beta sarà pronta.
                    </p>
                    <button 
                      onClick={() => {
                        setIsModalOpen(false);
                        setTimeout(() => setFormState('idle'), 500);
                      }}
                      className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-[#2ED47A] transition-colors w-full"
                    >
                      Torna alla Home
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <p className="text-[#8C8C8C] text-sm mb-2">
                      Compila i campi sottostanti. I tuoi dati verranno inviati per la valutazione del tuo profilo.
                    </p>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-white/80">Email</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2ED47A] transition-colors"
                        placeholder="La tua email"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-white/80">Nome</label>
                        <input 
                          type="text" 
                          required
                          value={formData.nome}
                          onChange={(e) => setFormData({...formData, nome: e.target.value})}
                          className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2ED47A] transition-colors"
                          placeholder="Il tuo nome"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-white/80">Cognome</label>
                        <input 
                          type="text" 
                          required
                          value={formData.cognome}
                          onChange={(e) => setFormData({...formData, cognome: e.target.value})}
                          className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2ED47A] transition-colors"
                          placeholder="Il tuo cognome"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-white/80">Professione</label>
                      <input 
                        type="text" 
                        required
                        value={formData.professione}
                        onChange={(e) => setFormData({...formData, professione: e.target.value})}
                        className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2ED47A] transition-colors"
                        placeholder="Es: Regista, Sceneggiatore, Produttore..."
                      />
                    </div>

                    <div className="pt-4 mt-2 border-t border-white/[0.05]">
                      <button 
                        type="submit"
                        disabled={formState === 'loading'}
                        className="w-full px-8 py-3.5 rounded-xl bg-[#2ED47A] text-black font-semibold hover:bg-[#26c06b] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {formState === 'loading' ? (
                          <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        ) : (
                          <>Invia Pre-iscrizione <ArrowRight className="w-4 h-4" /></>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}