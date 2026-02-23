import React from "react";
import { motion } from "framer-motion";
import { MapPin, Info, Mountain, Layers } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { SAINTE_VICTOIRE_FORMATIONS } from "@/data/geological-data";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { springPresets } from "@/lib/motion";

interface InteractiveMapProps {
  selectedFormation?: string;
  onFormationSelect: (formation: string) => void;
}

/**
 * Composant Carte Interactive de la Sainte-Victoire
 * Présente une vue schématique du massif avec des points d'intérêt géologiques
 */
export function InteractiveMap({ selectedFormation, onFormationSelect }: InteractiveMapProps) {
  const formations = SAINTE_VICTOIRE_FORMATIONS;

  // Coordonnées relatives (x, y) pour les points sur le schéma du massif
  const points = [
    { id: "calc-urgonien", x: "50%", y: "15%", label: "Crête Sommitale" },
    { id: "calc-tithonique", x: "45%", y: "45%", label: "Paroi Calcaire" },
    { id: "breches-tholonet", x: "35%", y: "75%", label: "Pied de Montagne" },
    { id: "argiles-vitrolles", x: "70%", y: "85%", label: "Plaine du Cengle" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Zone Carte / Schéma */}
      <div className="lg:col-span-7 space-y-6">
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border bg-muted shadow-lg">
          {/* Background Image - Vue du Massif */}
          <img
            src={IMAGES.SAINTE_VICTOIRE_1_41}
            alt="Massif de la Sainte-Victoire"
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

          {/* SVG Overlay for Structural Zones (Simplified) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <path 
              d="M 10 90 Q 30 20 50 10 Q 70 20 90 90"
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              className="text-primary"
              vectorEffect="non-scaling-stroke"
              transform="scale(10, 5)" 
            />
          </svg>

          {/* Interactive Hotspots */}
          {points.map((point) => (
            <motion.button
              key={point.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ ...springPresets.bouncy, delay: 0.2 }}
              onClick={() => onFormationSelect(point.id)}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 z-10 group",
                "flex flex-col items-center gap-2"
              )}
              style={{ left: point.x, top: point.y }}
            >
              <div className={cn(
                "p-2 rounded-full transition-all duration-300",
                selectedFormation === point.id 
                  ? "bg-accent text-accent-foreground scale-125 shadow-xl ring-4 ring-accent/20" 
                  : "bg-primary text-primary-foreground hover:scale-110"
              )}>
                <MapPin className="w-5 h-5" />
              </div>
              <span className={cn(
                "px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase transition-all",
                "bg-background/80 backdrop-blur-sm border border-border shadow-sm",
                selectedFormation === point.id ? "text-accent border-accent" : "text-muted-foreground"
              )}>
                {point.label}
              </span>
            </motion.button>
          ))}

          {/* Legende Flottante */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
            <div className="bg-background/60 backdrop-blur-md p-3 rounded-xl border border-border/40 text-xs font-medium">
              <p className="flex items-center gap-2">
                <Mountain className="w-3 h-3 text-primary" />
                Schéma structural du massif
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {formations.map((f) => (
            <button
              key={f.id}
              onClick={() => onFormationSelect(f.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                selectedFormation === f.id
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Zone Détails / Sélection */}
      <div className="lg:col-span-5">
        <Card className="h-full border-border bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col">
          {selectedFormation ? (
            <motion.div
              key={selectedFormation}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={springPresets.gentle}
              className="flex flex-col h-full"
            >
              {/* Header Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={formations.find(f => f.id === selectedFormation)?.imageUrl}
                  alt={selectedFormation}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Badge variant="outline" className="bg-accent/80 text-white border-none">
                    {formations.find(f => f.id === selectedFormation)?.age}
                  </Badge>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold font-serif text-primary mb-1">
                    {formations.find(f => f.id === selectedFormation)?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground italic">
                    Localisation : {formations.find(f => f.id === selectedFormation)?.location}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 h-fit">
                      <Info className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/80">
                      {formations.find(f => f.id === selectedFormation)?.description}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <div className="p-2 rounded-lg bg-accent/10 h-fit">
                      <Layers className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">Caractéristiques</p>
                      <p className="text-sm leading-relaxed text-foreground/80">
                        {formations.find(f => f.id === selectedFormation)?.characteristics}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-muted-foreground animate-bounce" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Explorez le massif</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                Cliquez sur un point de la carte ou sur une formation pour découvrir les secrets de la roche.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
