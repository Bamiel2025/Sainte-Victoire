import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Minimize2, Info, Microscope, Mountain, ExternalLink, FileText, Search } from "lucide-react";
import { STRATIGRAPHIC_DATA } from "@/data/stratigraphy-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    Dialog,
    DialogContent,
    DialogTrigger,
    DialogTitle,
} from "@/components/ui/dialog";

export function StratigraphicViewer() {
    const [selectedStageId, setSelectedStageId] = useState<string>(STRATIGRAPHIC_DATA[0].id);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [zoomedImage, setZoomedImage] = useState<{ url: string; title: string } | null>(null);

    const selectedStage = STRATIGRAPHIC_DATA.find(s => s.id === selectedStageId) || STRATIGRAPHIC_DATA[0];

    const handleZoom = (url: string, title: string) => {
        setZoomedImage({ url, title });
    };

    return (
        <div className={cn("grid h-[calc(100vh-4rem)] gap-4 p-4", isFullscreen ? "grid-cols-1" : "lg:grid-cols-12")}>

            {/* Scale Sidebar */}
            {!isFullscreen && (
                <Card className="lg:col-span-3 overflow-hidden flex flex-col h-full bg-background/50 backdrop-blur-sm border-muted">
                    <div className="p-4 border-b bg-muted/20 flex items-center justify-between">
                        <div>
                            <h2 className="font-serif text-xl font-bold text-foreground">Échelle Stratigraphique</h2>
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                    Échelle Chrono.
                                </h2>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    asChild
                                    className="h-7 text-[10px] px-2 gap-1.5 border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors"
                                >
                                    <a href="/images/brgm_chartre_chronostratigraphique.pdf" target="_blank" rel="noopener noreferrer">
                                        <FileText className="w-3 h-3" />
                                        Charte BRGM
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        <div className="grid grid-cols-[3rem_3.5rem_1fr] border-collapse bg-white/30">
                            {[...STRATIGRAPHIC_DATA].reverse().map((stage, index, reversedData) => {
                                // Calculate spans for System (Level 1)
                                const isFirstInSystem = index === 0 || reversedData[index - 1].system !== stage.system;
                                const systemSpan = isFirstInSystem ? reversedData.filter(s => s.system === stage.system).length : 0;

                                // Calculate spans for Group (Level 2)
                                const isFirstInGroup = index === 0 || reversedData[index - 1].group !== stage.group;
                                const groupSpan = isFirstInGroup ? reversedData.filter(s => s.group === stage.group && s.system === stage.system).length : 0;

                                return (
                                    <React.Fragment key={stage.id}>
                                        {/* K-Pg Boundary Indicator */}
                                        {stage.id === "maastrichtien" && (
                                            <div className="col-span-full relative h-0 z-20">
                                                <div className="absolute inset-x-0 -top-[1px] h-[2px] bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                                                <div className="absolute right-2 -top-2.5">
                                                    <span className="flex items-center gap-1 px-1.5 py-0.5 bg-red-600 text-[8px] font-black text-white rounded shadow-lg uppercase tracking-tighter ring-1 ring-white/30 backdrop-blur-sm">
                                                        <div className="w-1 h-1 rounded-full bg-white animate-pulse" />
                                                        Limite K-Pg
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        {/* System Column (Level 1) */}
                                        {isFirstInSystem && (
                                            <div
                                                className="border-r border-b border-black/10 flex items-center justify-center p-1"
                                                style={{ gridRow: `span ${systemSpan}`, backgroundColor: stage.color }}
                                            >
                                                <span className={cn(
                                                    "[writing-mode:vertical-lr] rotate-180 text-[10px] font-black uppercase tracking-widest whitespace-nowrap",
                                                    stage.color === "#000000" ? "text-white/90" : "text-primary/80"
                                                )}>
                                                    {stage.system}
                                                </span>
                                            </div>
                                        )}

                                        {/* Group Column (Level 2) - Vertical Labels as in the image */}
                                        {isFirstInGroup && (
                                            <div
                                                className="border-r border-b border-black/10 flex items-center justify-center p-1"
                                                style={{ gridRow: `span ${groupSpan}`, backgroundColor: stage.color }}
                                            >
                                                <span className={cn(
                                                    "[writing-mode:vertical-lr] rotate-180 text-[9px] font-bold leading-none py-2 text-center",
                                                    stage.color === "#000000" ? "text-white/80" : "text-muted-foreground/80"
                                                )}>
                                                    {stage.group}
                                                </span>
                                            </div>
                                        )}

                                        {/* Stage Column (Level 3) */}
                                        <button
                                            onClick={() => setSelectedStageId(stage.id)}
                                            className={cn(
                                                "relative flex items-center px-3 py-4 text-left border-b border-black/5 transition-all duration-200",
                                                selectedStageId === stage.id ? "ring-2 ring-primary ring-inset z-10" : "hover:brightness-95"
                                            )}
                                            style={{ backgroundColor: stage.color }}
                                        >
                                            <div className="flex flex-col">
                                                <span className={cn(
                                                    "text-[11px] font-bold leading-none mb-1",
                                                    stage.color === "#000000" ? "text-white" : "text-foreground"
                                                )}>
                                                    {stage.name}
                                                </span>
                                                <span className={cn(
                                                    "text-[9px] opacity-70 font-mono italic",
                                                    stage.color === "#000000" ? "text-white/80" : "text-foreground/80"
                                                )}>
                                                    {stage.age}
                                                </span>
                                            </div>
                                            {selectedStageId === stage.id && (
                                                <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary" />
                                            )}
                                        </button>
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </ScrollArea>
                    <div className="p-2 border-t bg-muted/10 text-[10px] text-center text-muted-foreground italic">
                        Couleurs standards BRGM
                    </div>
                </Card>
            )}

            {/* Main Content Area */}
            <div className={cn("flex flex-col gap-4", isFullscreen ? "col-span-1" : "lg:col-span-9")}>

                {/* Top: Image Viewer */}
                <Card className="relative flex-1 overflow-hidden bg-black/90 group rounded-xl border-none shadow-2xl">
                    <div className="absolute top-4 right-4 z-20 flex gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="bg-black/40 hover:bg-black/60 text-white backdrop-blur-md rounded-full"
                            onClick={() => handleZoom(selectedStage.imageUrl, selectedStage.name)}
                        >
                            <Search className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="bg-black/40 hover:bg-black/60 text-white backdrop-blur-md rounded-full"
                            onClick={() => setIsFullscreen(!isFullscreen)}
                        >
                            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                        </Button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedStage.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="absolute inset-0 cursor-zoom-in"
                            onClick={() => handleZoom(selectedStage.imageUrl, selectedStage.name)}
                        >
                            <img
                                src={selectedStage.imageUrl}
                                alt={selectedStage.name}
                                className="w-full h-full object-contain"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </motion.div>
                    </AnimatePresence>

                    <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                        <span className="inline-block px-2 py-0.5 mb-2 text-[10px] font-bold uppercase tracking-wider bg-black/50 text-white border border-white/20 backdrop-blur-sm rounded">
                            {selectedStage.system}
                        </span>
                        <h1 className="text-3xl font-bold text-white font-serif tracking-tight drop-shadow-md">
                            {selectedStage.name}
                        </h1>
                    </div>
                </Card>

                {/* Bottom: Data Panels */}
                {!isFullscreen && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-80 shrink-0">
                        {/* Stratigraphy Panel */}
                        <Card className="p-5 flex flex-col bg-background/80 backdrop-blur-sm border-muted">
                            <div className="flex items-center gap-2 mb-3 text-primary">
                                <Mountain className="w-5 h-5" />
                                <h3 className="font-bold uppercase tracking-wider text-sm">Stratigraphie & Lithologie</h3>
                            </div>
                            <ScrollArea className="flex-1">
                                <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                                    {selectedStage.stratigraphy}
                                </p>
                                {selectedStage.rockImages && selectedStage.rockImages.length > 0 && (
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        {selectedStage.rockImages.map((img, i) => (
                                            <div key={i} className="group relative aspect-video rounded-lg overflow-hidden border bg-muted cursor-pointer" onClick={() => handleZoom(img.url, img.name)}>
                                                <img src={img.url} alt={img.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-[10px] text-white font-bold px-1 text-center">{img.name}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </ScrollArea>
                        </Card>

                        {/* Paleontology Panel */}
                        <Card className="p-5 flex flex-col bg-background/80 backdrop-blur-sm border-muted">
                            <div className="flex items-center gap-2 mb-3 text-secondary">
                                <Microscope className="w-5 h-5" />
                                <h3 className="font-bold uppercase tracking-wider text-sm">Contenu Paléontologique</h3>
                            </div>
                            <ScrollArea className="flex-1">
                                <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                                    {selectedStage.paleontology}
                                </p>
                                {selectedStage.fossilImages && selectedStage.fossilImages.length > 0 && (
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        {selectedStage.fossilImages.map((img, i) => (
                                            <div key={i} className="group relative aspect-video rounded-lg overflow-hidden border bg-muted cursor-pointer" onClick={() => handleZoom(img.url, img.name)}>
                                                <img src={img.url} alt={img.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-[10px] text-white font-bold px-1 text-center">{img.name}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {selectedStage.description && (
                                    <>
                                        <Separator className="my-3 opacity-50" />
                                        <div className="flex items-start gap-2 text-xs text-muted-foreground italic">
                                            <Info className="w-4 h-4 shrink-0 text-primary mt-0.5" />
                                            <span>{selectedStage.description}</span>
                                        </div>
                                    </>
                                )}
                            </ScrollArea>
                        </Card>
                    </div>
                )}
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

        </div>
    );
}
