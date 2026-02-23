export interface GlossaryTerm {
    term: string;
    definition: string;
    category?: "Lithologie" | "Paléontologie" | "Tectonique" | "Environnement";
    imageUrl?: string;
}

export const GLOSSARY_DATA: GlossaryTerm[] = [
    {
        term: "Ammonites",
        definition: "Mollusques céphalopodes marins ayant vécu du Dévonien au Crétacé, caractérisés par une coquille plane et spiralée.",
        category: "Paléontologie"
    },
    {
        term: "Argiles rouges",
        definition: "Dépôts sédimentaires continentaux riches en oxydes de fer, caractéristiques des plaines d'inondation du Maastrichtien en Provence (Rognacien).",
        category: "Lithologie"
    },
    {
        term: "Bauxite",
        definition: "Roche sédimentaire résiduelle riche en aluminium, formée par l'altération de roches calcaires sous climat tropical humide.",
        category: "Lithologie"
    },
    {
        term: "Bélemnites",
        definition: "Céphalopodes marins fossiles dont on retrouve souvent la partie dure (le rostre) en forme de balle de fusil.",
        category: "Paléontologie"
    },
    {
        term: "Brèche",
        definition: "Roche sédimentaire constituée de fragments anguleux cimentés, témoignant souvent d'un transport court ou d'une activité tectonique proche.",
        category: "Lithologie"
    },
    {
        term: "Calcaire",
        definition: "Roche sédimentaire composée majoritairement de carbonate de calcium (CaCO3), souvent issue de l'accumulation de débris organiques marins.",
        category: "Lithologie"
    },
    {
        term: "Chevauchement",
        definition: "Déformation tectonique de compression où des terrains plus anciens sont poussés par-dessus des terrains plus récents.",
        category: "Tectonique"
    },
    {
        term: "Chronostratigraphie",
        definition: "Branche de la stratigraphie qui étudie l'âge des couches sédimentaires et l'ordre de leur dépôt dans le temps.",
        category: "Environnement",
        imageUrl: "/images/chronostratigraphie santonien au danien.png"
    },
    {
        term: "Discordance",
        definition: "Contact anormal entre deux couches géologiques montrant une lacune de temps ou une différence géométrique (ex: couches inclinées sous des couches horizontales).",
        category: "Tectonique"
    },
    {
        term: "Fluviatile",
        definition: "Se dit des dépôts ou des formes de relief produits par les fleuves et les rivières.",
        category: "Environnement"
    },
    {
        term: "Lacustre",
        definition: "Relatif aux phénomènes et aux sédiments se produisant dans ou autour d'un lac.",
        category: "Environnement"
    },
    {
        term: "Lignite",
        definition: "Roche carbonée intermédiaire entre la tourbe et la houille, issue de la décomposition de végétaux dans des milieux humides forestiers (Fuvelien).",
        category: "Lithologie"
    },
    {
        term: "Marne",
        definition: "Roche sédimentaire composée d'un mélange de calcaire et d'argile (généralement entre 35% and 65% d'argile).",
        category: "Lithologie"
    },
    {
        term: "Poudingue",
        definition: "Roche sédimentaire composée de galets arrondis par l'érosion (usure par l'eau) liés par un ciment naturel.",
        category: "Lithologie"
    },
    {
        term: "Rudistes",
        definition: "Bivalves marins du Crétacé, aujourd'hui disparus, qui construisaient des massifs récifaux analogues aux coraux actuels.",
        category: "Paléontologie"
    },
    {
        term: "Syntectonique",
        definition: "Se dit d'un phénomène (sédimentation, érosion) qui se produit en même temps que la déformation tectonique d'une région.",
        category: "Tectonique"
    },
    {
        term: "Urgonien",
        definition: "Faciès calcaire blanc très pur et compact du Crétacé inférieur, formant souvent des reliefs abrupts comme les crêtes de la Sainte-Victoire.",
        category: "Lithologie"
    }
];

