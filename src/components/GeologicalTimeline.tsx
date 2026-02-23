import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Clock } from "lucide-react";
import { GEOLOGICAL_DATA, GeologicalPeriod } from "@/lib/index";
import { cn } from "@/lib/utils";

interface GeologicalTimelineProps {
  selectedPeriod?: string;
  onPeriodSelect: (period: string) => void;
}

export function GeologicalTimeline({ selectedPeriod, onPeriodSelect }: GeologicalTimelineProps) {
  return (
    <div className="relative flex flex-col gap-12 py-8">
      {/* Vertical Background Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border/40 -translate-x-1/2 hidden md:block" />

      {GEOLOGICAL_DATA.map((era, eraIndex) => (
        <section key={era.id} className="relative">
          {/* Era Header */}
          <div className="flex items-center gap-4 mb-8 md:justify-center sticky top-20 z-10">
            <div 
              className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-md"
              style={{ backgroundColor: era.color }}
            >
              Ère {era.name}
            </div>
            <div className="h-px flex-1 bg-border/20 md:hidden" />
            <span className="font-mono text-[10px] text-muted-foreground whitespace-nowrap">
              {era.startMa} - {era.endMa} Ma
            </span>
          </div>

          <div className="space-y-6">
            {era.periods.map((period, periodIndex) => {
              const isSelected = selectedPeriod === period.id;
              const isEven = periodIndex % 2 === 0;

              return (
                <motion.div
                  key={period.id}
                  initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: periodIndex * 0.1 }}
                  className={cn(
                    "relative flex flex-col md:flex-row items-center gap-6 group",
                    isEven ? "md:flex-row-reverse" : "md:flex-row"
                  )}
                >
                  {/* Timeline Dot */}
                  <div 
                    className={cn(
                      "absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-background z-20 transition-all duration-300",
                      isSelected ? "scale-150 ring-4 ring-primary/20" : "group-hover:scale-125",
                      period.color
                    )}
                  />

                  {/* Content Card */}
                  <button
                    onClick={() => onPeriodSelect(period.id)}
                    className={cn(
                      "w-full md:w-[calc(50%-2rem)] text-left p-5 rounded-2xl transition-all duration-300 border",
                      isSelected 
                        ? "bg-card border-primary/50 shadow-xl ring-1 ring-primary/20"
                        : "bg-card/50 border-border hover:border-primary/30 hover:bg-card hover:shadow-md",
                      "ml-12 md:ml-0"
                    )}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <h3 className={cn(
                          "text-lg font-bold transition-colors",
                          isSelected ? "text-primary" : "text-foreground"
                        )}>
                          {period.name}
                        </h3>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span className="font-mono text-[11px]">{period.startMa} Ma</span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {period.shortDescription}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {period.keyFormations.slice(0, 2).map((formation) => (
                          <span 
                            key={formation} 
                            className="text-[10px] px-2 py-0.5 rounded-md bg-secondary/50 text-secondary-foreground border border-secondary"
                          >
                            {formation}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary/80 group-hover:text-primary transition-colors">
                        En savoir plus <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </button>

                  {/* Spacer for MD screens to align properly */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}

      {/* Footer Info */}
      <div className="flex justify-center mt-12">
        <div className="px-6 py-4 rounded-xl bg-muted/30 border border-border/50 text-center max-w-md">
          <p className="text-xs text-muted-foreground italic">
            L'échelle des temps géologiques illustre la succession des événements ayant formé le massif de la Sainte-Victoire sur plus de 300 millions d'années.
          </p>
        </div>
      </div>
    </div>
  );
}
