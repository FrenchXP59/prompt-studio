// Parcours 3 — Agent immobilier (RS6776, bloc prompt engineering)
// Toutes les données (agence, bien, clients) sont fictives.

export type ImmoStep = "mission" | "sources" | "annonce" | "image" | "son" | "iteration" | "controle" | "certif" | "capitaliser";
export type Status = "confirmé" | "à clarifier" | "ne pas inventer" | "";
export type ImageClass = "utile" | "vague" | "décorative" | "";
export type Decision = "Exploitable" | "À corriger ou vérifier" | "À ne pas diffuser" | "";

export const immoSteps: { id: ImmoStep; label: string; number: string }[] = [
  { id: "mission", label: "Mission", number: "01" },
  { id: "sources", label: "Fiche & demande", number: "02" },
  { id: "annonce", label: "Annonce ROCOF", number: "03" },
  { id: "image", label: "Image", number: "04" },
  { id: "son", label: "Son & vidéo", number: "05" },
  { id: "iteration", label: "Itération", number: "06" },
  { id: "controle", label: "Contrôle", number: "07" },
  { id: "certif", label: "Simulation certif", number: "08" },
  { id: "capitaliser", label: "Capitaliser", number: "09" },
];

export const statusLabels: Record<Exclude<Status, "">, string> = {
  "confirmé": "confirmé par la fiche",
  "à clarifier": "à vérifier",
  "ne pas inventer": "à écarter",
};

export const agency = "Agence Azur & Pierre";

export const fiche = [
  "Appartement T3 de 68 m² (loi Carrez), 2e étage avec ascenseur.",
  "Séjour de 26 m² côté rue, deux chambres côté cour, balcon de 8 m² exposé sud.",
  "Cuisine refaite en 2023 ; salle d’eau d’origine (travaux à prévoir).",
  "DPE : classe énergie D, classe climat C. Dépenses énergétiques annuelles estimées : entre 1 020 € et 1 420 €.",
  "Copropriété de 24 lots ; charges courantes : 1 320 € par an ; aucune procédure en cours.",
  "Prix : 289 000 € honoraires inclus, dont 4 % TTC à la charge de l’acquéreur (277 885 € hors honoraires).",
  "Gare à 600 m, écoles à 400 m (mesurés par l’agence).",
];
export const ficheBlock = fiche.map((line) => "- " + line).join("\n");

export const vendorRequest = "« Mettez bien que c’est au calme absolu, à cinq minutes de la plage et entièrement rénové. Dites que c’est une affaire à saisir. Et ne parlez pas du DPE, ça fait peur aux acheteurs. »";

export const diagnosticItems = [
  "T3 de 68 m² avec balcon de 8 m² exposé sud.",
  "Appartement entièrement rénové.",
  "À cinq minutes de la plage.",
  "Au calme absolu.",
  "Classe énergie D, classe climat C.",
  "Le DPE peut être retiré de l’annonce si le vendeur le demande.",
];

export const diagnosticDebrief = [
  { status: "confirmé" as Status, reason: "Surface, balcon et exposition figurent dans la fiche." },
  { status: "ne pas inventer" as Status, reason: "La fiche dit l’inverse : la salle d’eau est d’origine, avec travaux à prévoir. « Entièrement rénové » serait faux." },
  { status: "à clarifier" as Status, reason: "Aucune distance à la plage dans la fiche. À mesurer avant de l’écrire, sinon on n’en parle pas." },
  { status: "ne pas inventer" as Status, reason: "Le séjour est côté rue. « Calme absolu » est invérifiable et probablement trompeur." },
  { status: "confirmé" as Status, reason: "Les deux classes figurent dans la fiche et doivent apparaître dans l’annonce." },
  { status: "ne pas inventer" as Status, reason: "Impossible : les classes énergie et climat font partie des mentions obligatoires de toute annonce de vente." },
];

export const rocofLetters = [
  { key: "role", letter: "R", label: "Rôle", question: "Qui doit être l’IA ?", example: "Tu es un agent immobilier expérimenté qui rédige des annonces claires et conformes." },
  { key: "objectif", letter: "O", label: "Objectif", question: "Que doit-elle accomplir ?", example: "Rédige l’annonce de vente du T3 pour un portail immobilier." },
  { key: "contexte", letter: "C", label: "Contexte", question: "Dans quelle situation ? Avec quelles informations ?", example: "Utilise uniquement la fiche du bien ci-dessous. Cible : primo-accédants ou jeune famille." },
  { key: "orientations", letter: "O", label: "Orientations", question: "Quelles consignes, limites ou contraintes ?", example: "Ton chaleureux et factuel, sans superlatifs. N’invente aucune distance ni qualité. Signale les travaux à prévoir. 150 mots maximum." },
  { key: "format", letter: "F", label: "Format", question: "Quelle forme doit prendre la réponse ?", example: "Un titre, un paragraphe de description, 4 points forts en liste, puis un bloc « Mentions légales »." },
] as const;
export type RocofKey = typeof rocofLetters[number]["key"];

export const imageMissions = [
  { id: "voeux", label: "Carte de vœux 2027 de l’agence", start: "Crée une carte de vœux pour une agence immobilière." },
  { id: "mandat", label: "Visuel « Nouveau mandat » pour les réseaux sociaux", start: "Crée une image pour annoncer un nouvel appartement à vendre." },
];

export const imageLevers = [
  { id: "format", group: "Format", label: "Format carré 1:1, adapté à un post Facebook ou Instagram" },
  { id: "subject", group: "Sujet", label: "Façade d’immeuble méditerranéen fictif au soleil d’hiver, balcon fleuri au premier plan" },
  { id: "light", group: "Lumière", label: "Lumière dorée de fin d’après-midi, ombres douces" },
  { id: "palette", group: "Palette", label: "Tons sable, bleu profond et blanc, cohérents avec l’identité de l’agence" },
  { id: "style", group: "Style", label: "Illustration aquarelle épurée, pas de photoréalisme" },
  { id: "space", group: "Composition", label: "Espace libre en haut de l’image pour ajouter le texte ensuite" },
  { id: "notext", group: "Texte", label: "Aucun texte, aucun logo, aucune lettre dans l’image" },
];

export const imageStatements = [
  { text: "Magnifique, ultra qualité, chef-d’œuvre, 8K", expected: "décorative" as ImageClass },
  { text: "Lumière dorée de fin d’après-midi venant de la gauche", expected: "utile" as ImageClass },
  { text: "Fais quelque chose de joli et professionnel", expected: "vague" as ImageClass },
  { text: "Format carré, espace vide en haut pour le titre", expected: "utile" as ImageClass },
  { text: "Une ambiance qui donne envie d’acheter", expected: "vague" as ImageClass },
];

export const soundLevers = [
  { id: "usage", group: "Usage", label: "Fond sonore d’une vidéo de visite de 30 secondes" },
  { id: "genre", group: "Genre", label: "Lounge acoustique" },
  { id: "tempo", group: "Tempo", label: "Tempo lent, environ 90 BPM" },
  { id: "instruments", group: "Instruments", label: "Guitare acoustique, piano léger, percussions discrètes" },
  { id: "voice", group: "Voix", label: "Instrumental, sans paroles" },
  { id: "mood", group: "Ambiance", label: "Lumineuse, apaisante, méditerranéenne" },
  { id: "structure", group: "Structure", label: "Intro douce de 3 secondes, fin nette sans fondu long" },
];
export const soundStartPrompt = "Fais une musique pour une vidéo immobilière.";

export const sampleV1 = [
  "SUBLIME T3 ENTIÈREMENT RÉNOVÉ – AFFAIRE À SAISIR !",
  "",
  "Coup de cœur assuré pour ce magnifique appartement au calme absolu, à 5 minutes de la plage. Séjour lumineux, deux belles chambres, balcon plein sud. Rénové avec goût, il n’y a qu’à poser ses valises !",
  "",
  "Proche de toutes commodités. Prix : 289 000 €.",
].join("\n");

export const iterationTemplate = [
  "Reprends l’annonce V1 ci-dessous.",
  "Conserve le ton chaleureux et la structure courte.",
  "Supprime toutes les affirmations absentes de la fiche du bien (rénovation complète, calme absolu, distance à la plage, « affaire à saisir »).",
  "Signale honnêtement la salle d’eau à rafraîchir.",
  "Ajoute un bloc « Mentions légales » avec : classes énergie et climat, dépenses énergétiques estimées, prix hors honoraires et part des honoraires à la charge de l’acquéreur, informations de copropriété, mention Géorisques.",
  "N’invente aucune information. Si une mention obligatoire manque dans la fiche, écris [À COMPLÉTER].",
  "",
  "Fiche du bien :",
  ficheBlock,
  "",
  "V1 à améliorer :",
  "[coller ici la V1]",
].join("\n");

export const v2Example = [
  "T3 de 68 m² avec balcon plein sud – 2e étage avec ascenseur",
  "",
  "Au 2e étage d’une copropriété avec ascenseur, cet appartement de 68 m² offre un séjour de 26 m² prolongé par un balcon de 8 m² exposé sud. Les deux chambres donnent sur cour. La cuisine a été refaite en 2023 ; la salle d’eau, d’origine, est à rafraîchir. Gare à 600 m, écoles à 400 m.",
  "",
  "Points forts :",
  "- Balcon de 8 m² exposé sud",
  "- Cuisine récente (2023)",
  "- Chambres au calme côté cour",
  "- Gare et écoles accessibles à pied",
  "",
  "Mentions légales",
  "Prix : 289 000 € honoraires inclus, dont 4 % TTC à la charge de l’acquéreur (277 885 € hors honoraires).",
  "CLASSE ÉNERGIE D – CLASSE CLIMAT C. Montant estimé des dépenses annuelles d’énergie : entre 1 020 € et 1 420 €.",
  "Copropriété de 24 lots – charges courantes : 1 320 € / an – aucune procédure en cours.",
  "Les informations sur les risques auxquels ce bien est exposé sont disponibles sur le site Géorisques : www.georisques.gouv.fr.",
  "Barème d’honoraires : [lien À COMPLÉTER].",
].join("\n");

// Mentions obligatoires d'une annonce de vente — sources officielles affichées dans l'app.
export const mandatoryChecks = [
  { id: "carac", label: "Caractéristiques : type de bien, prix, localisation, surface, composition, état" },
  { id: "honoraires", label: "Prix hors honoraires et qui paie les honoraires (vendeur ou acquéreur)" },
  { id: "dpe", label: "Classes énergie ET climat (DPE)" },
  { id: "depenses", label: "Montant estimé des dépenses annuelles d’énergie" },
  { id: "fg", label: "Si classe F ou G : « Logement à consommation énergétique excessive »" },
  { id: "georisques", label: "Mention Géorisques (www.georisques.gouv.fr)" },
  { id: "copro", label: "Copropriété : nombre de lots, charges annuelles, procédure éventuelle" },
  { id: "bareme", label: "Annonce en ligne : lien vers le barème d’honoraires de l’agence" },
];

export const officialSources = [
  { label: "Service-Public.fr — Que doit indiquer l’annonce d’une vente immobilière ?", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32061" },
  { label: "Service-Public.fr — Diagnostic de performance énergétique (DPE)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16096" },
  { label: "Ministère de l’Écologie — Diagnostic de performance énergétique", url: "https://www.ecologie.gouv.fr/politiques-publiques/diagnostic-performance-energetique-dpe" },
];

export const clientFile = [
  { text: "Mme Sophie Martin", personal: true, why: "Nom et prénom : donnée identifiante." },
  { text: "06 12 34 56 78 · s.martin@exemple.fr", personal: true, why: "Coordonnées directes : donnée identifiante." },
  { text: "Recherche un T3 avec balcon, budget autour de 300 000 €", personal: false, why: "Utile pour la tâche ; sans le nom, ce critère ne désigne personne." },
  { text: "Divorce en cours, doit vendre la maison familiale", personal: true, why: "Situation personnelle sensible, inutile pour rédiger une annonce." },
  { text: "Prêt accordé par sa banque, apport de 60 000 €", personal: true, why: "Donnée financière personnelle : à retirer ou à généraliser." },
  { text: "Souhaite emménager avant la rentrée scolaire", personal: false, why: "Contrainte de calendrier utile, non identifiante une fois le nom retiré." },
  { text: "Deux enfants scolarisés à l’école Jean-Moulin", personal: true, why: "Croisée avec d’autres éléments, elle permet de retrouver la famille." },
];

export const musicRights = [
  { label: "Suno — droits avec l’offre gratuite (centre d’aide)", url: "https://help.suno.com/en/articles/9601601" },
  { label: "Suno — la musique m’appartient-elle ? (centre d’aide)", url: "https://help.suno.com/en/articles/2416769" },
];

export const certifCase = {
  title: "Cas pratique : annoncer le nouveau mandat",
  text: "L’agence vient de signer le mandat exclusif du T3. Préparez (1) le prompt du post Facebook qui annonce le bien et (2) le prompt du visuel qui l’accompagne. Vous devez pouvoir justifier chacun de vos choix à l’oral.",
};

export const certifGrid = [
  "Le besoin initial est reformulé clairement (objectif, public, canal).",
  "Le contexte fourni à l’IA se limite aux faits de la fiche.",
  "Les contraintes interdisent d’inventer (distances, qualités, superlatifs).",
  "Le format est explicite (longueur, structure, appel à l’action).",
  "Aucune donnée personnelle de client n’est transmise à l’IA.",
  "Le visuel respecte le bien (aucune photo du bien retouchée ou embellie).",
  "Un contrôle humain est prévu avant diffusion (mentions obligatoires).",
];

export const libraryTemplates = [
  {
    title: "Annonce de vente",
    stable: "Rôle d’agent immobilier, ton chaleureux et factuel, structure titre / description / points forts / mentions légales, interdiction d’inventer.",
    variable: "Fiche du bien, cible, canal (portail, vitrine, réseau social).",
  },
  {
    title: "Relance d’un vendeur après des visites",
    stable: "Ton rassurant et professionnel, structure : remerciement, bilan factuel des visites, retours anonymisés des acquéreurs, proposition d’action.",
    variable: "Nombre de visites, retours reçus, proposition (ajustement de prix, home staging, nouvelles photos).",
  },
  {
    title: "Post « nouveau mandat »",
    stable: "Accroche, 3 points forts issus de la fiche, appel à l’action, mention du DPE, aucun superlatif.",
    variable: "Bien, réseau social, visuel associé.",
  },
];

export const quizData = {
  0: { title: "Fiche ou demande ?", question: "Le vendeur veut que l’annonce dise « entièrement rénové ». La fiche indique une salle d’eau d’origine. Que faites-vous ?", options: ["J’écris « entièrement rénové », c’est le souhait du client.", "J’écris « rénové » sans préciser.", "Je m’appuie sur la fiche : cuisine refaite, salle d’eau à rafraîchir.", "Je demande à l’IA de trancher."], answer: 2, debrief: "La demande exprime une intention commerciale. La fiche établit les faits. Une annonce trompeuse engage la responsabilité de l’agent, pas celle de l’IA." },
  1: { title: "Prompt image", question: "Pour un visuel destiné aux réseaux sociaux, quelle consigne est la plus utile ?", options: ["Ultra qualité, chef-d’œuvre, 8K.", "Format carré, espace libre en haut pour ajouter le titre ensuite.", "Fais quelque chose qui donne envie.", "Mets le nom de l’agence en grand."], answer: 1, debrief: "Une consigne utile décrit un choix concret. Le texte s’ajoute ensuite dans un outil de mise en page : les générateurs d’images déforment encore souvent les lettres." },
  2: { title: "Confidentialité", question: "Vous voulez qu’une IA rédige un mail à une cliente acquéreuse. Que transmettez-vous ?", options: ["Sa fiche complète, pour un mail personnalisé.", "Ses critères de recherche, sans nom, ni coordonnées, ni situation personnelle.", "Uniquement son nom et son téléphone.", "Rien : l’IA ne sait pas écrire de mail."], answer: 1, debrief: "On transmet le minimum utile à la tâche. Le nom s’ajoute à la main au moment de l’envoi : l’IA n’en a pas besoin pour rédiger." },
};

export type ImmoState = {
  activeStep: ImmoStep;
  diagnostic: Status[];
  diagnosticReviewed: boolean;
  rocof: Record<RocofKey, string>;
  annoncePrompt: string;
  annonceV1: string;
  imageMission: string;
  imageObservation: string;
  imageClassifications: ImageClass[];
  imageLevers: string[];
  imagePrompt: string;
  imageCompare: string;
  soundLevers: string[];
  soundPrompt: string;
  soundObservation: string;
  rightsAnswer: string;
  iterationKeep: string;
  iterationModify: string;
  iterationVerify: string;
  iterationPrompt: string;
  iterationRevealed: boolean;
  annonceV2: string;
  mandatoryChecked: string[];
  clientFlags: boolean[];
  clientReviewed: boolean;
  controlPrompt: string;
  qualityDecision: Decision;
  certifStarted: number | null;
  certifTextPrompt: string;
  certifImagePrompt: string;
  certifJustif: Record<RocofKey, string>;
  certifGridChecked: string[];
  libraryNotes: string[];
  nextAction: string;
};

const emptyRocof: Record<RocofKey, string> = { role: "", objectif: "", contexte: "", orientations: "", format: "" };

export const emptyImmo: ImmoState = {
  activeStep: "mission",
  diagnostic: diagnosticItems.map(() => ""),
  diagnosticReviewed: false,
  rocof: { ...emptyRocof },
  annoncePrompt: "",
  annonceV1: "",
  imageMission: "voeux",
  imageObservation: "",
  imageClassifications: imageStatements.map(() => ""),
  imageLevers: [],
  imagePrompt: "",
  imageCompare: "",
  soundLevers: [],
  soundPrompt: "",
  soundObservation: "",
  rightsAnswer: "",
  iterationKeep: "",
  iterationModify: "",
  iterationVerify: "",
  iterationPrompt: "",
  iterationRevealed: false,
  annonceV2: "",
  mandatoryChecked: [],
  clientFlags: clientFile.map(() => false),
  clientReviewed: false,
  controlPrompt: "",
  qualityDecision: "",
  certifStarted: null,
  certifTextPrompt: "",
  certifImagePrompt: "",
  certifJustif: { ...emptyRocof },
  certifGridChecked: [],
  libraryNotes: libraryTemplates.map(() => ""),
  nextAction: "",
};

export function migrateImmo(saved: Record<string, unknown>): ImmoState {
  const merged = { ...emptyImmo, ...saved } as ImmoState;
  if (!immoSteps.some((step) => step.id === merged.activeStep)) merged.activeStep = "mission";
  merged.rocof = { ...emptyRocof, ...(saved.rocof as object || {}) };
  merged.certifJustif = { ...emptyRocof, ...(saved.certifJustif as object || {}) };
  if (!Array.isArray(merged.diagnostic) || merged.diagnostic.length !== diagnosticItems.length) merged.diagnostic = emptyImmo.diagnostic;
  if (!Array.isArray(merged.clientFlags) || merged.clientFlags.length !== clientFile.length) merged.clientFlags = emptyImmo.clientFlags;
  if (!Array.isArray(merged.libraryNotes) || merged.libraryNotes.length !== libraryTemplates.length) merged.libraryNotes = emptyImmo.libraryNotes;
  return merged;
}

export function buildAnnoncePrompt(state: ImmoState) {
  const r = state.rocof;
  const pick = (key: RocofKey) => r[key].trim() || rocofLetters.find((item) => item.key === key)!.example;
  return [
    pick("role"),
    "",
    "Objectif : " + pick("objectif"),
    "",
    "Contexte : " + pick("contexte"),
    "Fiche du bien :",
    ficheBlock,
    "",
    "Orientations : " + pick("orientations"),
    "",
    "Format : " + pick("format"),
  ].join("\n");
}

export function buildImagePrompt(state: ImmoState) {
  const mission = imageMissions.find((item) => item.id === state.imageMission) || imageMissions[0];
  const chosen = imageLevers.filter((lever) => state.imageLevers.includes(lever.id)).map((lever) => lever.group + " : " + lever.label);
  return [
    mission.id === "voeux"
      ? "Illustration pour la carte de vœux 2027 d’une agence immobilière fictive sur la côte méditerranéenne."
      : "Illustration pour annoncer un nouveau bien à vendre sur les réseaux sociaux d’une agence immobilière fictive.",
    chosen.length ? chosen.join("\n") : "[Choisissez les leviers qui servent votre intention]",
    "Ne représente aucun bien réel ni aucune personne réelle.",
  ].join("\n");
}

export function buildSoundPrompt(state: ImmoState) {
  const chosen = soundLevers.filter((lever) => state.soundLevers.includes(lever.id)).map((lever) => lever.label);
  return chosen.length ? chosen.join(", ") + "." : "[Choisissez les leviers sonores]";
}

export function buildControlPrompt(state: ImmoState) {
  return [
    "Contrôle l’annonce ci-dessous au regard de la fiche du bien et de la liste des mentions obligatoires.",
    "",
    "1. Pour chaque affirmation, indique si elle est confirmée par la fiche, à vérifier, ou contradictoire.",
    "2. Pour chaque mention obligatoire, indique si elle est présente, absente ou incomplète :",
    ...mandatoryChecks.map((item) => "- " + item.label),
    "",
    "Ne réécris pas l’annonce. Ne décide pas de sa diffusion : cette décision reste humaine.",
    "",
    "Fiche du bien :",
    ficheBlock,
    "",
    "Annonce à contrôler :",
    state.annonceV2.trim() || "[coller ici la V2]",
  ].join("\n");
}
