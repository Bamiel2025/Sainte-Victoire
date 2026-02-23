import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Mountain, Info, Layers, ChevronRight, Hash } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { GeologicalPeriod, GEOLOGICAL_DATA } from "@/lib/index";
import { SAINTE_VICTOIRE_FORMATIONS } from "@/data/geological-data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface PeriodDetailsProps {
  period: GeologicalPeriod | null;
}

/**
 * Panneau détaillé affichant les informations d'une période géologique sélectionnée.
 * Inspiré par la stratigraphie provençale et le minimalisme lithique.
 */
export function PeriodDetails({ period }: PeriodDetailsProps) {
  // Trouver l'ère correspondante pour l'affichage du contexte
  const era = GEOLOGICAL_DATA.find((e) => e.id === period?.eraId);

  // Filtrer les formations spécifiques à la Sainte-Victoire liées à cette période
  const relatedFormations = SAINTE_VICTOIRE_FORMATIONS.filter((f) => {
    if (!period) return false;
    const periodName = period.name.toLowerCase();
    const formationAge = f.age.toLowerCase();
    return formationAge.includes(periodName) || periodName.includes(formationAge);
  });

  return (
    <div className="w-full min-h-[500px] flex flex-col">
      <AnimatePresence mode="wait">
        {!period ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-border rounded-3xl bg-muted/30"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Layers className="w-8 h-8 text-primary/60" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Exploration Stratigraphique</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">
              Sélectionnez une période dans la frise chronologique pour découvrir les secrets géologiques de la Sainte-Victoire.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={period.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Header Section */}
            <section className="relative overflow-hidden rounded-3xl border border-border bg-card">
              <div className="absolute inset-0 z-0">
                <img
                  src={period.imageUrl || IMAGES.SAINTE_VICTOIRE_2_42}
                  alt={period.name}
                  className="w-full h-full object-cover opacity-20 scale-105 blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
              </div>

              <div className="relative z-10 p-6 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="outline" className="bg-background/50 backdrop-blur-sm border-primary/20">
                    {era?.name}
                  </Badge>
                  <Badge className={`${period.color} text-white border-none shadow-sm`}>
                    {period.startMa} — {period.endMa} Ma
                  </Badge>
                </div>

                <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 tracking-tight">
                  {period.name}
                </h2>
                
                <p className="text-lg md:text-xl text-foreground/80 font-medium max-w-2xl leading-relaxed">
                  {period.shortDescription}
                </p>
              </div>
            </section>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Info Column */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 md:p-8 border-none shadow-lg bg-card/50 backdrop-blur-sm ring-1 ring-border/50">
                  <div className="flex items-center gap-2 mb-6 text-primary">
                    <Info className="w-5 h-5" />
                    <h3 className="text-lg font-bold uppercase tracking-wider">Contexte Géologique</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {period.description}
                  </p>
                  
                  <Separator className="my-8 opacity-50" />
                  
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2">
                      <Layers className="w-4 h-4 text-accent" />
                      Formations Clés de la Période
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {period.keyFormations.map((formation, idx) => (
                        <li 
                          key={idx} 
                          className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50 text-sm font-medium border border-border/40 hover:border-accent/40 transition-colors"
                        >
                          <ChevronRight className="w-4 h-4 text-accent" />
                          {formation}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>

                {/* Sainte-Victoire Specific Formations */}
                {relatedFormations.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold px-2 flex items-center gap-2">
                      <Mountain className="w-6 h-6 text-accent" />
                      Traces visibles à la Sainte-Victoire
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      {relatedFormations.map((form) => (
                        <Card key={form.id} className="group overflow-hidden border-border/40 bg-card hover:shadow-xl transition-all duration-300">
                          <div className="flex flex-col md:flex-row">
                            <div className="w-full md:w-48 h-48 md:h-auto overflow-hidden">
                              <img 
                                src={form.imageUrl}
                                alt={form.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            </div>
                            <div className="flex-1 p-6">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="text-lg font-bold">{form.name}</h4>
                                <Badge variant="secondary">{form.age}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {form.description}
                              </p>
                              <div className="flex items-center gap-4 text-xs font-mono text-primary/70">
                                <span className="flex items-center gap-1">
                                  <Hash className="w-3 h-3" /> {form.location}
                                </span>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar Stats Column */}
              <aside className="space-y-6">
                <Card className="p-6 border-none shadow-md bg-accent/5 ring-1 ring-accent/20">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Chronologie
                  </h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-tighter font-mono">Début</span>
                        <div className="text-2xl font-mono font-bold">-{period.startMa}</div>
                      </div>
                      <div className="text-xs text-muted-foreground pb-1 font-mono">Millions d'années</div>
                    </div>
                    
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        className={`h-full ${period.color} opacity-80`}
                      />
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-tighter font-mono">Fin</span>
                        <div className="text-2xl font-mono font-bold">-{period.endMa}</div>
                      </div>
                      <div className="text-xs text-muted-foreground pb-1 font-mono font-medium">
                        {period.endMa === 0 ? "Présent" : "Ma"}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="overflow-hidden border-border/40">
                  <img 
                    src={period.id === 'cretaceous' ? IMAGES.LIMESTONE_FORMATION_1 : 
                         period.id === 'jurassic' ? IMAGES.JURASSIC_LANDSCAPE_2 : 
                         period.id === 'triassic' ? IMAGES.LIMESTONE_FORMATION_5 : 
                         IMAGES.SAINTE_VICTOIRE_2_42}
                    alt="Géologie locale"
                    className="w-full aspect-square object-cover"
                  />
                  <div className="p-4 bg-muted/30">
                    <p className="text-xs italic text-muted-foreground text-center">
                      Affleurement typique du faciès {period.name} en Provence Centrale.
                    </p>
                  </div>
                </Card>
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
