import { IMAGES } from "@/assets/images";

/**
 * Interface pour les événements majeurs de l'histoire géologique provençale
 */
export interface GeologicalEvent {
  id: string;
  title: string;
  period: string;
  dateRange: string;
  description: string;
  impact: string;
  imageUrl: string;
}

/**
 * Interface pour les formations rocheuses spécifiques à la Sainte-Victoire
 */
export interface RockFormation {
  id: string;
  name: string;
  age: string;
  description: string;
  characteristics: string;
  location: string;
  imageUrl: string;
}

/**
 * Chronologie détaillée des événements géologiques ayant façonné la Provence
 */
export const PROVENCE_GEOLOGICAL_HISTORY: GeologicalEvent[] = [
  {
    id: "hercynian-base",
    title: "Le Socle Varisque",
    period: "Paléozoïque (Carbonifère)",
    dateRange: "-360 à -300 Ma",
    description: "Formation de la chaîne hercynienne par collision continentale. Les roches sont métamorphisées sous une pression intense.",
    impact: "Création du socle cristallin rigide (gneiss, granites) visible aujourd'hui dans les massifs des Maures et de l'Esterel.",
    imageUrl: IMAGES.GEOLOGICAL_LAYERS_9
  },
  {
    id: "marine-sedimentation",
    title: "La Grande Transgression",
    period: "Mésozoïque (Jurassique)",
    dateRange: "-200 à -145 Ma",
    description: "La mer Téthys recouvre la Provence. Des sédiments calcaires et marneux s'accumulent sur des centaines de mètres d'épaisseur.",
    impact: "Dépôt des calcaires gris massifs qui forment l'ossature profonde de la montagne Sainte-Victoire.",
    imageUrl: IMAGES.JURASSIC_LANDSCAPE_2
  },
  {
    id: "urgonian-reefs",
    title: "L'Ére des Récifs Urgoniens",
    period: "Crétacé inférieur (Barrémien)",
    dateRange: "-130 à -115 Ma",
    description: "Installation de plates-formes carbonatées peu profondes. Des micro-organismes et des coraux bâtissent d'immenses bancs de calcaire pur.",
    impact: "Formation du calcaire blanc éclatant (faciès Urgonien) qui constitue la crête sommitale et les falaises sud.",
    imageUrl: IMAGES.LIMESTONE_FORMATION_3
  },
  {
    id: "pyrenean-uplift",
    title: "Le Soulèvement Pyrénéo-Provençal",
    period: "Éocène",
    dateRange: "-50 à -35 Ma",
    description: "La remontée de la plaque ibérique vers le nord compresse la Provence, provoquant des plissements et des chevauchements spectaculaires.",
    impact: "Naissance du relief de la Sainte-Victoire. La montagne est littéralement propulsée vers le haut et vers le sud.",
    imageUrl: IMAGES.GEOLOGICAL_TIMELINE_3
  },
  {
    id: "alpine-echo",
    title: "La Surrection Alpine",
    period: "Oligocène / Miocène",
    dateRange: "-30 à -10 Ma",
    description: "La formation des Alpes voisines accentue les contraintes tectoniques. Le massif subit des cassures et des ajustements verticaux.",
    impact: "Mise en place de la silhouette asymétrique actuelle, avec son versant sud abrupt et son versant nord en pente douce.",
    imageUrl: IMAGES.GEOLOGICAL_LAYERS_6
  }
];

/**
 * Inventaire des formations rocheuses emblématiques du massif de la Sainte-Victoire
 */
export const SAINTE_VICTOIRE_FORMATIONS: RockFormation[] = [
  {
    id: "calc-urgonien",
    name: "Calcaire Urgonien",
    age: "Crétacé inférieur",
    description: "Calcaire blanc laiteux, extrêmement dur et compact, souvent dépourvu de stratification visible à grande échelle.",
    characteristics: "Cassure conchoïdale, pureté chimique élevée (99% de carbonate de calcium). Sensible à la karstification.",
    location: "Crête sommitale (Croix de Provence, Pic des Mouches) et grandes falaises sud.",
    imageUrl: IMAGES.LIMESTONE_FORMATION_8
  },
  {
    id: "breches-tholonet",
    name: "Brèches du Tholonet",
    age: "Paléocène (Danien)",
    description: "Formation sédimentaire composée de fragments anguleux de calcaires plus anciens, cimentés par une matrice argilo-calcaire rouge.",
    characteristics: "Aspect de 'poudingue' à éléments anguleux. Témoigne d'une érosion violente lors de la surrection du massif.",
    location: "Pied de la face Sud, notamment aux abords du village du Tholonet.",
    imageUrl: IMAGES.GEOLOGICAL_LAYERS_4
  },
  {
    id: "calc-tithonique",
    name: "Calcaires Tithoniques",
    age: "Jurassique supérieur",
    description: "Succession de bancs calcaires gris-bleu, souvent séparés par de fins lits marneux.",
    characteristics: "Présence fréquente de fossiles marins (ammonites, bélemnites). Plus sombre que l'Urgonien.",
    location: "Base de la haute muraille calcaire, visible sur le sentier des Venturiers.",
    imageUrl: IMAGES.GEOLOGICAL_LAYERS_10
  },
  {
    id: "argiles-vitrolles",
    name: "Argiles de Vitrolles",
    age: "Crétacé supérieur (Rognacien)",
    description: "Sédiments fluvio-lacustres composés d'argiles rouges et de marnes, déposés dans des bassins continentaux.",
    characteristics: "Couleur rouge brique intense due à l'oxydation du fer (climat tropical de l'époque).",
    location: "Plaine du Cengle et bas de pente du versant sud.",
    imageUrl: IMAGES.GEOLOGICAL_LAYERS_5
  }
];
