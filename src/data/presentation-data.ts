export interface PresentationSlide {
    id: string;
    title: string;
    imageUrl: string;
    description?: string;
    period?: string; // To be filled if known
}

const BASE_PATH = "/sainte_victoire/";

export const PRESENTATION_SLIDES: PresentationSlide[] = [
    {
        id: "slide-01",
        title: "Introduction - Journée de la Géodiversité",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_49_18.239Z.png`,
    },
    {
        id: "slide-02",
        title: "Contexte Géologique",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_51_24.168Z.png`,
    },
    {
        id: "slide-03",
        title: "Carte Géologique Simplifiée",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_53_15.703Z.png`,
    },
    {
        id: "slide-04",
        title: "Trias - Evaporites et Argiles",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_53_53.634Z.png`,
    },
    {
        id: "slide-05",
        title: "Jurassique Inférieur - Lias",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_54_26.908Z.png`,
    },
    {
        id: "slide-06",
        title: "Jurassique Moyen - Dogger",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_54_54.559Z.png`,
    },
    {
        id: "slide-07",
        title: "Jurassique Supérieur - Malm",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_56_43.866Z.png`,
    },
    {
        id: "slide-08",
        title: "Crétacé Inférieur",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_57_18.425Z.png`,
    },
    {
        id: "slide-09",
        title: "Crétacé Supérieur - Bauxite",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_58_15.021Z.png`,
    },
    {
        id: "slide-10",
        title: "Crétacé Supérieur - Lacustre",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_58_31.950Z.png`,
    },
    {
        id: "slide-11",
        title: "Crétacé final - Dinosaures",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_58_54.813Z.png`,
    },
    {
        id: "slide-12",
        title: "Limite K-T - Extinction",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T08_59_32.235Z.png`,
    },
    {
        id: "slide-13",
        title: "Cénozoïque - Paléocène",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_00_33.181Z.png`,
    },
    {
        id: "slide-14",
        title: "Eocène - Brèche",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_00_43.678Z.png`,
    },
    {
        id: "slide-15",
        title: "Oligocène - Tectonique",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_01_13.701Z.png`,
    },
    {
        id: "slide-16",
        title: "Miocène - Surrection",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_01_43.433Z.png`,
    },
    {
        id: "slide-17",
        title: "Paysage Actuel 1",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_02_16.134Z.png`,
    },
    {
        id: "slide-18",
        title: "Paysage Actuel 2",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_03_07.141Z.png`,
    },
    {
        id: "slide-19",
        title: "Conclusion - Patrimoine",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_03_55.360Z.png`,
    },
    {
        id: "slide-20",
        title: "Remerciements",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_04_39.944Z.png`,
    },
    {
        id: "slide-21",
        title: "Questions / Réponses",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_05_26.090Z.png`,
    },
    {
        id: "slide-22",
        title: "Fin",
        imageUrl: `${BASE_PATH}Présentation_Journée de la Géodiversité_2022-10-06T09_05_56.548Z.png`,
    },
];
