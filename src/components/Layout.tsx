import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mountain, Map, History, Info } from "lucide-react";
import { ROUTE_PATHS } from "@/lib/index";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(64);
  const [sections, setSections] = useState({
    panorama: true,
    timeline: false,
    map: false,
    glossary: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    if (headerRef.current) {
      resizeObserver.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const navItems = [
    { name: "Panorama", path: "#panorama", icon: Mountain },
    { name: "Échelle des Temps", path: "#timeline", icon: History },
    { name: "Coupe Géologique", path: "#map", icon: Map },
    { name: "Glossaire", path: "#glossary", icon: Info },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/30 selection:text-accent-foreground">
      {/* Fixed Header */}
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b",
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-border/50 py-2 shadow-sm"
            : "bg-transparent border-transparent py-4"
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link
            to={ROUTE_PATHS.HOME}
            className="flex items-center gap-2 group transition-transform active:scale-95"
          >
            <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Mountain className="w-6 h-6 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight leading-none font-heading">
                Provence Géo
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">
                Sainte-Victoire
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-full transition-all duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[280px] bg-card border-l z-50 md:hidden p-6 shadow-2xl"
            >
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-lg font-medium text-foreground hover:bg-primary/5 hover:text-primary rounded-xl transition-all"
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </a>
                ))}
              </nav>
              <div className="absolute bottom-8 left-6 right-6">
                <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                  Exploration stratigraphique du massif de la Sainte-Victoire.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main
        className="flex-grow"
        style={{ paddingTop: `${headerHeight}px` }}
      >
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-muted/30 border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Mountain className="w-5 h-5 text-primary" />
                <span className="font-bold tracking-tight font-heading italic">Sainte-Victoire Géologie</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                Une plateforme interactive dédiée à la compréhension de l'histoire géologique fascinante de la Provence, de l'ère primaire à nos jours.
              </p>
            </div>

            <div className="space-y-4">
              {/* Removed Resources section */}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Informations</h4>
              <p className="text-sm text-muted-foreground">
                Données basées sur les études lithostratigraphiques régionales et la charte internationale de chronostratigraphie.
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-4">
                <span>© 2026 Provence Géo</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>Aix-en-Provence</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
