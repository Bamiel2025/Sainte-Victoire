export interface StratigraphicStage {
    id: string;
    name: string;
    system: string; // Level 1 grouping (e.g., "Crétacé", "Paléogène")
    group: string;  // Level 2 grouping (e.g., "Supérieur", "Paléocène")
    age: string;
    color: string;
    stratigraphy: string;
    paleontology: string;
    imageUrl: string;
    description?: string;
    rockImages?: { name: string; url: string }[];
    fossilImages?: { name: string; url: string }[];
}

const BASE_PATH = "/sainte_victoire/";
const IMAGES_PATH = "/images/";

export const STRATIGRAPHIC_DATA: StratigraphicStage[] = [
    {
        id: "jurassique",
        name: "Tithonique",
        system: "Jurassique",
        group: "Supérieur",
        age: "152 - 145 Ma",
        color: "#34B2FF",
        stratigraphy: "Calcaires gris massifs du Lias, Dogger et Malm (Tithonique).",
        paleontology: "Ammonites, Bélemnites, grands reptiles marins.",
        imageUrl: `/images/paléogeographie jurassique.jpg`,
        description: "Forme l'ossature rigide de la montagne.",
    },
    {
        id: "cretace-inf",
        name: "Urgonien",
        system: "Crétacé",
        group: "Inférieur",
        age: "145 - 100 Ma",
        color: "#00D57D",
        stratigraphy: "Calcaires blancs massifs (Urgonien). Faciès récifal.",
        paleontology: "Rudistes, Coraux, Orbitolines.",
        imageUrl: `/images/paléogeographie cretace inferieur.jpg`,
        description: "Donne la couleur blanche caractéristique du sommet.",
    },
    {
        id: "santonien",
        name: "Santonien",
        system: "Crétacé",
        group: "Supérieur",
        age: "86 - 83 Ma",
        color: "#98E600",
        stratigraphy: "En Provence, il correspond à une période de sédimentation marine en contexte de bassin provençal, avec des dépôts influences par la tectonique alpine naissante.",
        paleontology: "Débris végétaux, pollens.",
        imageUrl: `/images/santonien.png`,
        description: "Période d'émersion majeure avant la sédimentation lacustre.",
        rockImages: [
            { name: "Lignites du Santonien", url: `${IMAGES_PATH}lignites santonien.png` }
        ],
    },
    {
        id: "campanien",
        name: "Campanien",
        system: "Crétacé",
        group: "Supérieur",
        age: "83 - 72 Ma",
        color: "#A6D900",
        stratigraphy: "Marnes et calcaires lacustres (Fuvélien à lignites, Bégudien).",
        paleontology: "Mollusques d'eau douce (Physes, Limnées), végétaux.",
        imageUrl: `/images/campanien.png`,
        description: "Installation de grands lacs côtiers en Provence.",
        fossilImages: [
            { name: "Fossile de lignite (Fuvélien)", url: `${IMAGES_PATH}fossile lignite fuvelien.png` }
        ],
        rockImages: [
            { name: "Bégudien", url: `${IMAGES_PATH}bégudien.png` }
        ],
    },
    {
        id: "maastrichtien",
        name: "Maastrichtien",
        system: "Crétacé",
        group: "Supérieur",
        age: "72 - 66 Ma",
        color: "#C2D900",
        stratigraphy: "Argiles rouges de Vitrolles (Rognacien). Milieu fluviatile.",
        paleontology: "Gisements mondiaux d'œufs de Dinosaures, Crocodiles, Tortues.",
        imageUrl: `${IMAGES_PATH}calcaires de rognac.png`,
        description: "L'époque glorieuse des titanosaures de la Sainte-Victoire.",
        fossilImages: [
            { name: "Œufs de Dinosaures", url: `${IMAGES_PATH}oeufs de dinosaures.jpg` },
            { name: "Fossiles du Crétacé Supérieur", url: `${IMAGES_PATH}fossiles cretacé supérieur.png` }
        ],
        rockImages: [
            { name: "Poudingue de la Galante", url: `${IMAGES_PATH}poudingue de la galante rognacien superieur.png` }
        ],
    },
    {
        id: "paleocene",
        name: "Danien",
        system: "Paléogène",
        group: "Paléocène",
        age: "66 - 56 Ma",
        color: "#FF9E17",
        stratigraphy: "Calcaires marneux, argiles et premiers dépôts de brèches syn-tectoniques.",
        paleontology: "Gastéropodes terrestres, premiers petits mammifères.",
        imageUrl: `/images/calcaires de vitrolles.png`,
        description: "Début de la compression pyrénéo-provençale.",
        fossilImages: [
            { name: "Oiseaux géants (Gargantuavis)", url: `${IMAGES_PATH}oiseaux géants.jpg` }
        ],
        rockImages: [
            { name: "Calcaires de Meyreuil (Thanétien)", url: `${IMAGES_PATH}calcaires de meyreuil thanétien.png` }
        ],
    },
    {
        id: "eocene",
        name: "",
        system: "Paléogène",
        group: "Éocène",
        age: "56 - 34 Ma",
        color: "#FFCC00",
        stratigraphy: "Poudingues et Brèches du Tholonet. Sédimentation torrentielle issue de l'érosion.",
        paleontology: "Restes de mammifères archaïques.",
        imageUrl: `/images/paléogeographie ypresien.png`,
        description: "Phase paroxysmale du soulèvement de la montagne.",
        rockImages: [
            { name: "Calcaires de Langesse (Yprésien)", url: `${IMAGES_PATH}calcaires de langesse ypresien.png` }
        ],
    },
    {
        id: "oligocene",
        name: "",
        system: "Paléogène",
        group: "Oligocène",
        age: "34 - 23 Ma",
        color: "#FFFF00",
        stratigraphy: "",
        paleontology: "",
        imageUrl: `/images/oligocène.jpg`,
        description: "",
    },
];
