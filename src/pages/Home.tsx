import React, { useState, useEffect, useMemo } from "react";
import { Layout } from "@/components/Layout";
import { StratigraphicViewer } from "@/components/StratigraphicViewer";

import { Card } from "@/components/ui/card";
import { Mountain, Map as MapIcon, History, X, Search, Info, ZoomIn } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { GLOSSARY_DATA, GlossaryTerm } from "@/data/glossary-data";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Home() {
  const [sections, setSections] = useState({
    panorama: true,
    timeline: false,
    map: false,
    glossary: false,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [zoomedImage, setZoomedImage] = useState<{ url: string; title: string } | null>(null);

  // Listen for hash changes to show only the selected section (exclusive mode)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "panorama" || hash === "timeline" || hash === "map" || hash === "glossary") {
        setSections({
          panorama: hash === "panorama",
          timeline: hash === "timeline",
          map: hash === "map",
          glossary: hash === "glossary",
        });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial check - if no hash, default to panorama
    if (!window.location.hash) {
      setSections({ panorama: true, timeline: false, map: false, glossary: false });
    } else {
      handleHashChange();
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const toggleSection = (id: keyof typeof sections) => {
    setSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const categories = useMemo(() => {
    const uniqueCategories = new Set(GLOSSARY_DATA.map(item => item.category));
    return Array.from(uniqueCategories).sort();
  }, []);

  const filteredGlossary = useMemo(() => {
    return GLOSSARY_DATA.filter(item => {
      const matchesSearch = searchTerm === "" ||
        item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === null || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <Layout>
      <div className="flex flex-col pb-20">
        <AnimatePresence mode="wait">
          {/* Panorama Section */}
          {sections.panorama && (
            <motion.section
              key="panorama"
              id="panorama"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="container mx-auto px-4 scroll-mt-20 pt-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-secondary/11 text-secondary">
                    <Mountain className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-serif font-bold tracking-tight">Le Massif de la Sainte-Victoire</h2>
                    <p className="text-muted-foreground">Panorama exceptionnel et Plateau du Cengle</p>
                  </div>
                </div>
                <Button variant="outline" size="icon" onClick={() => toggleSection("panorama")} className="rounded-full">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Aerial View */}
                <div className="lg:col-span-1">
                  <Card className="overflow-hidden border-none shadow-2xl group relative h-[350px] bg-muted/20">
                    <img
                      src="/images/sainte victoire et plateau cengle vue aerienne.jpg"
                      alt="Vue aérienne Sainte-Victoire et Cengle"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-6 left-6">
                      <h3 className="text-white font-bold text-xl drop-shadow-lg">Vue Aérienne</h3>
                      <p className="text-white/80 text-[10px] mt-1 uppercase tracking-widest font-mono">Photographie</p>
                    </div>
                  </Card>
                </div>

                {/* Cézanne Painting */}
                <div className="lg:col-span-1">
                  <Card className="overflow-hidden border-none shadow-2xl group relative h-[350px] bg-muted/20">
                    <img
                      src="/images/cezanne.jpg"
                      alt="La Sainte-Victoire par Paul Cézanne"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-6 left-6">
                      <h3 className="text-white font-bold text-xl drop-shadow-lg">Le Point de vue de l'Artiste</h3>
                      <p className="text-white/80 text-[10px] mt-1 uppercase tracking-widest font-mono">Paul Cézanne</p>
                    </div>
                  </Card>
                </div>

                {/* Text / Statistics */}
                <div className="lg:col-span-1">
                  <Card className="bg-primary/5 border-primary/10 p-6 h-[350px] flex flex-col justify-between overflow-hidden">
                    <div>
                      <h3 className="text-xl font-serif font-bold mb-3 text-primary">Un monument de la nature</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Le massif de la Sainte-Victoire, immortalisé par Cézanne, n'est pas seulement un symbole esthétique mais un véritable livre de géologie à ciel ouvert. Du Plateau du Cengle aux crêtes calcaires, chaque strate raconte une page de l'histoire de la Provence.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="p-3 rounded-xl bg-background border shadow-sm transition-transform hover:scale-105">
                        <div className="text-xl font-bold text-primary">1011m</div>
                        <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Alt. Max</div>
                      </div>
                      <div className="p-3 rounded-xl bg-background border shadow-sm transition-transform hover:scale-105">
                        <div className="text-xl font-bold text-primary">18km</div>
                        <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Longueur</div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.section>
          )}

          {/* Timeline Section */}
          {sections.timeline && (
            <motion.section
              key="timeline"
              id="timeline"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="scroll-mt-20 relative pt-4"
            >
              <div className="absolute top-4 right-10 z-50">
                <Button variant="ghost" size="icon" onClick={() => toggleSection("timeline")} className="rounded-full bg-background/50 backdrop-blur-sm border shadow-sm hover:bg-destructive hover:text-destructive-foreground">
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <StratigraphicViewer />
            </motion.section>
          )}

          {/* Map Section */}
          {sections.map && (
            <motion.section
              key="map"
              id="map"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="container mx-auto px-4 scroll-mt-20 pt-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <MapIcon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-serif font-bold tracking-tight">Coupe Géologique</h2>
                    <p className="text-muted-foreground">Interprétation de la structure profonde du massif</p>
                  </div>
                </div>
                <Button variant="outline" size="icon" onClick={() => toggleSection("map")} className="rounded-full">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <Card className="overflow-hidden border-none shadow-2xl bg-muted/30">
                <div className="relative group aspect-[16/7] min-h-[450px]">
                  <img
                    src="/images/coupe sainte victoire actuelle.jpg"
                    alt="Coupe géologique de la Sainte-Victoire"
                    className="w-full h-full object-contain p-8"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/70 to-transparent">
                    <h3 className="text-white font-bold text-2xl drop-shadow-md">Profil Structural Actuel</h3>
                    <p className="text-white/90 text-sm max-w-2xl mt-2 drop-shadow-sm">Vue transversale montrant les chevauchements, les écailles tectoniques et la complexité structurale du massif provençal.</p>
                  </div>
                </div>
              </Card>
            </motion.section>
          )}

          {/* Glossary Section */}
          {sections.glossary && (
            <motion.section
              key="glossary"
              id="glossary"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="container mx-auto px-4 scroll-mt-20 pt-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-orange-100 text-orange-600">
                    <Info className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-serif font-bold tracking-tight">Glossaire Géologique</h2>
                    <p className="text-muted-foreground">Définitions des termes clés abordés</p>
                  </div>
                </div>
                <Button variant="outline" size="icon" onClick={() => toggleSection("glossary")} className="rounded-full">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher un terme ou une définition..."
                      className="pl-10 py-6 text-lg rounded-2xl border-muted shadow-sm focus-visible:ring-orange-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Button
                      variant={selectedCategory === null ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(null)}
                      className="rounded-full px-4"
                    >
                      Tous
                    </Button>
                    {categories.map(cat => (
                      <Button
                        key={cat}
                        variant={selectedCategory === cat ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(cat)}
                        className="rounded-full px-4"
                        style={selectedCategory === cat ? { backgroundColor: 'orange', borderColor: 'orange' } : {}}
                      >
                        {cat}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredGlossary.length > 0 ? (
                    filteredGlossary.map((item, idx) => (
                      <Card key={idx} className="p-6 transition-all hover:shadow-lg border-muted/60 bg-background/50 backdrop-blur-sm flex flex-col gap-3 group">
                        <div className="flex items-start justify-between">
                          <h3 className="font-serif font-bold text-xl text-foreground group-hover:text-orange-600 transition-colors">{item.term}</h3>
                          {item.category && (
                            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 font-bold">
                              {item.category}
                            </span>
                          )}
                        </div>
                        {item.imageUrl && (
                          <div
                            className="relative aspect-video rounded-lg overflow-hidden border bg-muted mb-2 cursor-zoom-in group/img"
                            onClick={() => setZoomedImage({ url: item.imageUrl!, title: item.term })}
                          >
                            <img src={item.imageUrl} alt={item.term} className="w-full h-full object-cover transition-transform group-hover/img:scale-105" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                              <ZoomIn className="w-6 h-6 text-white drop-shadow-md" />
                            </div>
                          </div>
                        )}
                        <p className="text-sm leading-relaxed text-muted-foreground flex-1">
                          {item.definition}
                        </p>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-20 text-center text-muted-foreground">
                      Aucun terme ne correspond à votre recherche.
                    </div>
                  )}
                </div>
              </div>

              {/* Zoom Modal */}
              <Dialog open={!!zoomedImage} onOpenChange={(open) => !open && setZoomedImage(null)}>
                <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 border-none bg-black/90 backdrop-blur-xl">
                  <DialogTitle className="sr-only">{zoomedImage?.title}</DialogTitle>
                  {zoomedImage && (
                    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                      <img
                        src={zoomedImage.url}
                        alt={zoomedImage.title}
                        className="max-w-full max-h-[90vh] object-contain shadow-2xl"
                      />
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/20">
                        <p className="text-white text-sm font-bold uppercase tracking-widest">{zoomedImage.title}</p>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
