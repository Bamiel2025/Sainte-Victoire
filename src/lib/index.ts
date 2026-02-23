import { IMAGES } from "@/assets/images";

/**
 * Constantes de routes pour l'application
 */
export const ROUTE_PATHS = {
  HOME: "/",
} as const;

/**
 * Structure d'une période géologique
 */
export interface GeologicalPeriod {
  id: string;
  name: string;
  eraId: string;
  startMa: number;
  endMa: number;
  description: string;
  shortDescription: string;
  keyFormations: string[];
  color: string; // Correspond aux variables --chart-N du design system
  imageUrl: string;
}

/**
 * Structure d'une ère géologique regroupant plusieurs périodes
 */
export interface GeologicalEra {
  id: string;
  name: string;
  startMa: number;
  endMa: number;
  periods: GeologicalPeriod[];
  color: string;
}

/**
 * Données structurelles de l'échelle des temps géologiques pour la Provence
 * Les couleurs suivent la charte chronostratigraphique internationale adaptée au design system
 */
export const GEOLOGICAL_DATA: GeologicalEra[] = [
  {
    id: "cenozoic",
    name: "Cénozoïque",
    startMa: 66,
    endMa: 0,
    color: "var(--chart-1)",
    periods: [
      {
        id: "quaternary",
        name: "Quaternaire",
        eraId: "cenozoic",
        startMa: 2.58,
        endMa: 0,
        shortDescription: "Érosion intense et mise en place du relief actuel.",
        description: "Période marquée par les glaciations et l'érosion karstique qui a sculpté les falaises de la Sainte-Victoire. Les dépôts de versants (éboulis) se généralisent.",
        keyFormations: ["Éboulis de pente", "Alluvions fluviatiles", "Remplissages karstiques"],
        color: "bg-chart-1",
        imageUrl: IMAGES.GEOLOGICAL_LAYERS_1
      },
      {
        id: "neogene",
        name: "Néogène",
        eraId: "cenozoic",
        startMa: 23,
        endMa: 2.58,
        shortDescription: "Surrection finale des Alpes et soulèvement de la région.",
        description: "La Provence subit les contrecoups de l'orogenèse alpine. Les bassins sédimentaires se comblent et le relief de la Sainte-Victoire commence à dominer le paysage.",
        keyFormations: ["Marnes saumâtres", "Conglomérats de Valensole"],
        color: "bg-chart-1",
        imageUrl: IMAGES.GEOLOGICAL_LAYERS_2
      },
      {
        id: "paleogene",
        name: "Paléogène",
        eraId: "cenozoic",
        startMa: 66,
        endMa: 23,
        shortDescription: "Phase Pyrénéo-Provençale et Brèches du Tholonet.",
        description: "Époque charnière où la collision entre l'Ibérie et l'Europe plisse la Provence. C'est ici que se forment les célèbres Brèches du Tholonet au pied de la montagne.",
        keyFormations: ["Brèches du Tholonet", "Calcaires lacustres", "Argiles rouges de Vitrolles"],
        color: "bg-chart-1",
        imageUrl: IMAGES.GEOLOGICAL_LAYERS_3
      }
    ]
  },
  {
    id: "mesozoic",
    name: "Mésozoïque",
    startMa: 252,
    endMa: 66,
    color: "var(--chart-2)",
    periods: [
      {
        id: "cretaceous",
        name: "Crétacé",
        eraId: "mesozoic",
        startMa: 145,
        endMa: 66,
        shortDescription: "L'âge d'or des calcaires urgoniens blancs.",
        description: "La mer couvre la région. Des récifs coralliens massifs se développent, créant les calcaires blancs éclatants (Urgonien) qui forment aujourd'hui la crête de la Sainte-Victoire.",
        keyFormations: ["Calcaire Urgonien", "Grès verts", "Marnes bleues"],
        color: "bg-chart-2",
        imageUrl: IMAGES.LIMESTONE_FORMATION_1
      },
      {
        id: "jurassic",
        name: "Jurassique",
        eraId: "mesozoic",
        startMa: 201,
        endMa: 145,
        shortDescription: "Dépôts marins profonds et ammonites.",
        description: "La Provence est une plate-forme marine. Accumulation de couches de calcaires gris et de marnes. On y trouve le faciès tithonique caractéristique de la base du massif.",
        keyFormations: ["Calcaires à silex", "Faciès Tithonique", "Marnes à ammonites"],
        color: "bg-chart-3",
        imageUrl: IMAGES.JURASSIC_LANDSCAPE_1
      },
      {
        id: "triassic",
        name: "Trias",
        eraId: "mesozoic",
        startMa: 252,
        endMa: 201,
        shortDescription: "Lagunes et évaporites rouges.",
        description: "Climat aride. Dépôts de gypses et d'argiles rouges qui servent souvent de 'savon' tectonique lors des chevauchements de la Sainte-Victoire.",
        keyFormations: ["Argiles bariolées", "Gypses de l'Argens", "Dolomies"],
        color: "bg-chart-4",
        imageUrl: IMAGES.GEOLOGICAL_LAYERS_5
      }
    ]
  },
  {
    id: "paleozoic",
    name: "Paléozoïque",
    startMa: 541,
    endMa: 252,
    color: "var(--chart-5)",
    periods: [
      {
        id: "permian",
        name: "Permien",
        eraId: "paleozoic",
        startMa: 298,
        endMa: 252,
        shortDescription: "Le socle ancien et les volcans de l'Estérel.",
        description: "Fin de l'ère primaire. Formation du socle cristallin de la Provence. Bien que peu visible à la Sainte-Victoire même, il constitue la base profonde de la région.",
        keyFormations: ["Grès rouges", "Rhyolites", "Socle cristallin"],
        color: "bg-chart-5",
        imageUrl: IMAGES.GEOLOGICAL_LAYERS_8
      }
    ]
  }
];
