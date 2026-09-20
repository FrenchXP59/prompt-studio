export type Step = "mission" | "sources" | "production" | "image" | "iteration" | "control" | "challenge" | "capitalisation";
export type Decision = "Exploitable" | "À corriger ou vérifier" | "À ne pas diffuser" | "";
export type DiagnosticChoice = "confirmé" | "à clarifier" | "ne pas inventer" | "";
export type ImageClass = "utile" | "vague" | "décorative" | "";

export const workshopIntroVideoUrl = "https://www.youtube.com/embed/Z-heGBuUrh0";

export const steps: { id: Step; label: string; number: string }[] = [
  { id: "mission", label: "Mission", number: "01" },
  { id: "sources", label: "Texte & sources", number: "02" },
  { id: "production", label: "Production", number: "03" },
  { id: "image", label: "Image", number: "04" },
  { id: "iteration", label: "Itération", number: "05" },
  { id: "control", label: "Contrôle", number: "06" },
  { id: "challenge", label: "Challenge métier", number: "07" },
  { id: "capitalisation", label: "Capitaliser", number: "08" },
];

export const sourceFacts = [
  "12 managers volontaires, nommés depuis moins de 18 mois.",
  "Du 6 octobre au 14 novembre 2026 ; charge estimée : 2 h 15.",
  "Un atelier collectif à distance de 90 minutes et un échange de pratiques de 45 minutes en quatrième semaine.",
  "Objectif : préparer un rituel d’équipe de 30 minutes et formuler un retour constructif.",
  "Participation volontaire ; accord du responsable hiérarchique nécessaire.",
  "Le pilote n’est ni certifiant, ni obligatoire, ni lié à l’évaluation de la performance.",
];

export const sourceBlock = sourceFacts.map((fact) => "- " + fact).join("\n");

export const diagnosticItems = [
  "Un pilote Cap Managers est prévu du 6 octobre au 14 novembre 2026.",
  "Un atelier collectif de 90 minutes et un échange de pratiques de 45 minutes sont prévus.",
  "Le lien d’inscription et la date limite doivent être indiqués dans l’email.",
  "L’email devra mentionner un contact et les modalités techniques de connexion.",
  "Le programme est obligatoire pour tous les managers.",
  "Le programme est certifiant et compte dans l’évaluation annuelle.",
];

export const diagnosticDebrief = [
  { status: "confirmé", reason: "Les dates du pilote figurent dans la note validée." },
  { status: "confirmé", reason: "La note précise les deux séquences et leurs durées." },
  { status: "à clarifier", reason: "Ces informations seraient utiles dans l’email, mais ni le lien ni la date limite ne figurent dans les sources." },
  { status: "à clarifier", reason: "Le contact et les modalités techniques peuvent être nécessaires, mais ils ne sont pas fournis." },
  { status: "ne pas inventer", reason: "La note indique explicitement que la participation est volontaire." },
  { status: "ne pas inventer", reason: "La note exclut le caractère certifiant et le lien avec l’évaluation de la performance." },
];

export const sampleV1 = [
  "Objet : Inscrivez-vous au programme certifiant Cap Managers",
  "",
  "Bonjour,",
  "",
  "HelioTech lance Cap Managers, un programme obligatoire destiné à tous les managers. À partir du 6 octobre, vous participerez à plusieurs sessions animées par nos experts, avec un atelier collectif, un coaching individuel et des échanges réguliers.",
  "",
  "Ce parcours certifiant sera pris en compte dans votre évaluation annuelle. Merci de vous inscrire avant le 30 septembre sur le portail interne.",
].join("\n");

export const iterationPromptTemplate = [
  "Reprends la V1 ci-dessous.",
  "Conserve uniquement les informations confirmées dans les sources.",
  "Raccourcis l’introduction à deux phrases.",
  "Rends explicites l’objectif du programme, le caractère volontaire de la participation et la nécessité de l’accord du responsable hiérarchique.",
  "Ajoute à la fin une check-list « Avant de vous inscrire », limitée à trois points et uniquement à partir des informations disponibles.",
  "Ne crée ni lien, ni date limite, ni modalités techniques absents des sources.",
  "Fournis une V2 complète de l’email.",
  "",
  "Sources :",
  sourceBlock,
  "",
  "V1 à améliorer :",
  "[coller ici la V1]",
].join("\n");

export const v2Example = [
  "Objet : Cap Managers — pilote pour managers récemment nommés",
  "",
  "Bonjour,",
  "",
  "HelioTech Services prépare le lancement de Cap Managers, un pilote destiné à 12 managers volontaires nommés depuis moins de 18 mois. L’objectif est de vous aider à préparer un rituel d’équipe de 30 minutes et à formuler un retour constructif.",
  "",
  "Le pilote se déroulera du 6 octobre au 14 novembre 2026. Il comprend un atelier collectif à distance de 90 minutes et un échange de pratiques de 45 minutes en quatrième semaine, pour une charge estimée à 2 h 15.",
  "",
  "Avant de vous inscrire :",
  "- vérifier que vous êtes volontaire pour participer au pilote ;",
  "- obtenir l’accord de votre responsable hiérarchique ;",
  "- noter que les modalités pratiques d’inscription restent à confirmer.",
].join("\n");

export const imageStartPrompt = "Crée le portrait professionnel fictif d’une femme dans un bureau.";
export const imageLevers = [
  { id: "framing", label: "Plan poitrine, regard caméra, à hauteur des yeux", group: "Cadrage" },
  { id: "light", label: "Lumière naturelle douce depuis la gauche de l’image", group: "Lumière" },
  { id: "lens", label: "Focale portrait et profondeur de champ modérée", group: "Optique" },
  { id: "skin", label: "Texture de peau naturelle, imperfections discrètes, sans effet plastique", group: "Réalisme" },
  { id: "setting", label: "Bureau crédible, sobre, sans éléments parasites", group: "Environnement" },
  { id: "mood", label: "Ambiance éditoriale, rassurante et accessible", group: "Intention" },
];

export const imageStatements = [
  { text: "Make it amazing, masterpiece, stunning, best quality", expected: "décorative" as ImageClass },
  { text: "Soft natural window light from camera left", expected: "utile" as ImageClass },
  { text: "85mm portrait lens, eye-level framing, shallow depth of field", expected: "utile" as ImageClass },
  { text: "Make it professional", expected: "vague" as ImageClass },
  { text: "Natural skin texture, subtle imperfections, realistic pores, no plastic skin", expected: "utile" as ImageClass },
];

export type AppState = {
  activeStep: Step;
  role: "pilote" | "challenger";
  diagnostic: DiagnosticChoice[];
  diagnosticReviewed: boolean;
  diagnosticQuestion: string;
  productionStage: number;
  productionObjective: string;
  productionSources: string;
  productionConstraints: string;
  productionFormat: string;
  productionRole: string;
  productionPrompt: string;
  productionV1: string;
  imageStage: number;
  imageObservation: string;
  imageClassifications: ImageClass[];
  imageLevers: string[];
  imagePrompt: string;
  imageCompare: string;
  imageParameter: string;
  imagePrediction: string;
  iterationKeep: string;
  iterationModify: string;
  iterationVerify: string;
  iterationPrompt: string;
  iterationRevealed: boolean;
  iteratedOutput: string;
  controlPrompt: string;
  qualityDecision: Decision;
  challengeStage: number;
  challengeAnonymized: boolean;
  finalNeed: string;
  finalSources: string;
  finalUnknowns: string;
  finalPrompt: string;
  finalOutput: string;
  finalControl: string;
  finalDecision: Decision;
  nextAction: string;
  methodStable: string;
  methodVariable: string;
  methodControl: string;
  methodHuman: string;
  methodName: string;
  methodSkillRevealed: boolean;
};

export type UpdateApp = <K extends keyof AppState>(key: K, value: AppState[K]) => void;
export type GoTo = (step: Step) => void;

export const emptyApp: AppState = {
  activeStep: "mission",
  role: "pilote",
  diagnostic: diagnosticItems.map(() => ""),
  diagnosticReviewed: false,
  diagnosticQuestion: "",
  productionStage: 0,
  productionObjective: "",
  productionSources: "",
  productionConstraints: "",
  productionFormat: "",
  productionRole: "",
  productionPrompt: "",
  productionV1: "",
  imageStage: 0,
  imageObservation: "",
  imageClassifications: imageStatements.map(() => ""),
  imageLevers: [],
  imagePrompt: "",
  imageCompare: "",
  imageParameter: "",
  imagePrediction: "",
  iterationKeep: "",
  iterationModify: "",
  iterationVerify: "",
  iterationPrompt: "",
  iterationRevealed: false,
  iteratedOutput: "",
  controlPrompt: "",
  qualityDecision: "",
  challengeStage: 0,
  challengeAnonymized: false,
  finalNeed: "",
  finalSources: "",
  finalUnknowns: "",
  finalPrompt: "",
  finalOutput: "",
  finalControl: "",
  finalDecision: "",
  nextAction: "",
  methodStable: "",
  methodVariable: "",
  methodControl: "",
  methodHuman: "",
  methodName: "",
  methodSkillRevealed: false,
};

export function buildProductionPrompt(app: AppState) {
  const lines = [
    app.productionRole.trim() ? "Adopte ce point de vue seulement s’il apporte un vocabulaire ou un regard utile : " + app.productionRole.trim() + "." : "",
    "À partir uniquement des sources autorisées, produis le contenu demandé.",
    "",
    "Objectif : " + (app.productionObjective.trim() || "Présenter le pilote Cap Managers sans inventer les informations absentes."),
    "",
    "Contexte et sources autorisées :",
    app.productionSources.trim() || sourceBlock,
    "",
    "Contraintes et limites :",
    app.productionConstraints.trim() || "Utilise uniquement les faits confirmés. Signale les informations manquantes. Ne présente pas le pilote comme obligatoire, certifiant ou lié à l’évaluation.",
    "",
    "Format attendu : " + (app.productionFormat.trim() || "Un email court avec objet, corps de message et mentions à confirmer si nécessaire."),
    "",
    "Ne complète aucune information absente des sources. Si un point manque, signale-le clairement au lieu de l’inventer.",
  ];
  return lines.filter((line, index) => line || index > 0).join("\n");
}

export function buildImagePrompt(app: AppState) {
  const selected = imageLevers.filter((lever) => app.imageLevers.includes(lever.id)).map((lever) => lever.label);
  return [
    "Create a fictional professional editorial portrait of a woman in a credible office.",
    "Purpose: a reassuring, contemporary professional profile image.",
    selected.length ? "Visual choices: " + selected.join("; ") + "." : "Choose only the visual details that serve the intended use.",
    "Do not imitate a real person, do not add text, logos or distorted features.",
  ].join("\n");
}

export function buildControlPrompt(app: AppState) {
  return [
    "Contrôle le contenu ci-dessous uniquement au regard des sources fournies.",
    "",
    "Pour chaque affirmation importante, indique si elle est :",
    "- confirmée par les sources ;",
    "- à vérifier car absente ou insuffisamment précise ;",
    "- contradictoire avec les sources.",
    "",
    "Signale les informations absentes qui peuvent empêcher la diffusion.",
    "Ne réécris pas le contenu.",
    "Ne prends pas la décision finale de diffusion : cette décision reste humaine.",
    "",
    "Sources :",
    sourceBlock,
    "",
    "Contenu à contrôler :",
    app.iteratedOutput.trim() || "[coller ici la V2]",
  ].join("\n");
}

export function migrateSaved(saved: Record<string, unknown>): AppState {
  const oldSteps: Record<string, Step> = {
    mission: "mission",
    diagnostic: "sources",
    lab: "production",
    iteration: "iteration",
    quality: "control",
    challenge: "challenge",
  };
  const active = typeof saved.activeStep === "string" ? saved.activeStep as Step : oldSteps[String(saved.activeSpace)] || "mission";
  return {
    ...emptyApp,
    ...saved,
    activeStep: steps.some((step) => step.id === active) ? active : "mission",
    diagnostic: Array.isArray(saved.diagnostic) ? diagnosticItems.map((_, index) => saved.diagnostic?.[index] as DiagnosticChoice || "") : emptyApp.diagnostic,
    diagnosticQuestion: String(saved.diagnosticQuestion || saved.questions || ""),
    productionObjective: String(saved.productionObjective || saved.objective || ""),
    productionSources: String(saved.productionSources || saved.sources || ""),
    productionConstraints: String(saved.productionConstraints || saved.constraints || ""),
    productionFormat: String(saved.productionFormat || saved.format || ""),
    productionRole: String(saved.productionRole || saved.rolePrompt || ""),
    productionPrompt: String(saved.productionPrompt || saved.prompt || ""),
    productionV1: String(saved.productionV1 || saved.pastedOutput || ""),
    finalNeed: String(saved.finalNeed || saved.finalCase || ""),
    finalSources: String(saved.finalSources || ""),
    finalUnknowns: String(saved.finalUnknowns || ""),
    finalPrompt: String(saved.finalPrompt || ""),
    finalOutput: String(saved.finalOutput || ""),
    finalControl: String(saved.finalControl || ""),
  };
}

export const quizData = {
  0: { title: "Demande ou source ?", question: "Avant de demander un contenu à une IA, quel document permet de décider ce qui peut être affirmé ?", options: ["La demande reçue, car elle donne le ton.", "Le document le plus long.", "La note validée, car elle établit les faits utilisables.", "L’output le plus convaincant."], answer: 2, debrief: "La demande aide à comprendre l’intention. La note validée établit les faits utilisables : ce qui n’y figure pas doit rester à confirmer." },
  1: { title: "Précision image", question: "Quelle formulation apporte le plus d’information directement exploitable à un générateur d’image ?", options: ["Make it amazing.", "Make it professional.", "Soft natural window light from camera left.", "Masterpiece, best quality."], answer: 2, debrief: "Une précision utile décrit un choix concret. Elle ne garantit pas un résultat parfait, mais elle réduit la part laissée au modèle." },
  2: { title: "Décision humaine", question: "Un output contient une date absente de la source. Quelle action est la plus rigoureuse ?", options: ["La diffuser : elle paraît plausible.", "Demander à l’IA de la justifier.", "La marquer à vérifier, demander confirmation et corriger l’output.", "Réécrire tout le prompt."], answer: 2, debrief: "L’IA peut signaler un écart ; elle ne transforme pas une information absente en fait confirmé. La décision de diffusion reste humaine." },
};
