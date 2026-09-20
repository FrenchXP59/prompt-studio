export const optimisationVideoUrl = "https://www.youtube.com/embed/U6oIz7PEP00";

export type OptimisationScene =
  | "opening" | "context-sort" | "context-ab" | "criteria" | "criteria-ab"
  | "bias-question" | "bias-source" | "prompt-workflow" | "agentic" | "delegation" | "transfer";

export const optimisationGroups = [
  { id: "method", number: "01", label: "Passer à la méthode", scenes: ["opening"] },
  { id: "context", number: "02", label: "Choisir le contexte", scenes: ["context-sort", "context-ab"] },
  { id: "optimise", number: "03", label: "Optimiser", scenes: ["criteria", "criteria-ab"] },
  { id: "bias", number: "04", label: "Repérer les orientations", scenes: ["bias-question", "bias-source"] },
  { id: "workflow", number: "05", label: "Organiser et déléguer", scenes: ["prompt-workflow", "agentic", "delegation"] },
  { id: "transfer", number: "06", label: "Transférer", scenes: ["transfer"] },
] as const;

export const sceneMeta: Record<OptimisationScene, { number: string; label: string; group: string }> = {
  opening: { number: "1", label: "Ouverture", group: "method" },
  "context-sort": { number: "2", label: "Contexte", group: "context" },
  "context-ab": { number: "3", label: "Contexte A/B", group: "context" },
  criteria: { number: "4", label: "Critères", group: "optimise" },
  "criteria-ab": { number: "5", label: "Évaluer", group: "optimise" },
  "bias-question": { number: "6", label: "Question", group: "bias" },
  "bias-source": { number: "7", label: "Sources", group: "bias" },
  "prompt-workflow": { number: "8", label: "Prompt ou workflow", group: "workflow" },
  agentic: { number: "9", label: "Travail agentique", group: "workflow" },
  delegation: { number: "10", label: "Déléguer", group: "workflow" },
  transfer: { number: "11", label: "Mon workflow", group: "transfer" },
};

export const contextCards = [
  { text: "La demande initiale et le livrable attendu", note: "Elle aide à comprendre l’objectif." },
  { text: "Le document ou les données validées", note: "Ils permettent d’étayer la réponse." },
  { text: "Le public auquel le livrable est destiné", note: "Il peut modifier le niveau de langage et les priorités." },
  { text: "Une contrainte de confidentialité ou de validation", note: "Elle peut limiter ce qui est utilisable ou diffusable." },
  { text: "La date de mise à jour d’une source", note: "Elle aide à repérer une information potentiellement obsolète." },
  { text: "Le ton habituellement utilisé", note: "Utile seulement s’il sert le destinataire et l’usage." },
  { text: "La couleur du logo", note: "Sans effet sur le contenu produit dans cette situation." },
  { text: "La biographie complète du dirigeant", note: "À retenir seulement si elle influence réellement le livrable." },
];

export const criterionOptions = ["Clarté", "Concision", "Ton", "Structure", "Fidélité aux sources", "Accessibilité", "Pouvoir de conviction", "Action attendue", "Précision"];

export const workflowCards = [
  { text: "Résumer un email.", answer: "prompt", why: "Une demande ponctuelle, sans coordination d’étapes." },
  { text: "Chaque vendredi, récupérer cinq documents, extraire les chiffres, comparer à la semaine précédente, signaler les écarts puis préparer une synthèse.", answer: "workflow", why: "Plusieurs étapes, sources et contrôles doivent être organisés." },
  { text: "Corriger l’orthographe d’un texte.", answer: "prompt", why: "La tâche reste ponctuelle et circonscrite." },
  { text: "Rechercher plusieurs sources, les comparer, produire un rapport, enregistrer le fichier puis envoyer une synthèse.", answer: "workflow", why: "Le travail combine actions, outils, livrables et une diffusion à contrôler." },
];

export const delegationScenarios = [
  { id: "low", label: "Enjeu faible", text: "Préparer une première synthèse interne à partir de documents non sensibles.", hint: "Un contrôle final peut suffire selon le contexte." },
  { id: "medium", label: "Enjeu modéré", text: "Préparer une activité pédagogique ou une réponse client, relue avant diffusion.", hint: "La relecture et la validation du fond prennent plus de place." },
  { id: "high", label: "Enjeu élevé", text: "Analyser un document sensible ou préparer une communication externe engageante.", hint: "Les contrôles doivent intervenir plus tôt et à plusieurs endroits." },
];

export type OptimisationState = {
  activeScene: OptimisationScene;
  openingChoice: string;
  contextSorts: string[];
  contextDebrief: boolean;
  abPrediction: string[];
  abObserved: string[];
  inventedAxis: boolean;
  criteria: string[];
  criteriaPrompt: string;
  criteriaChoice: string;
  criteriaProof: string;
  biasEffects: string[];
  biasRewrite: string;
  biasAnswer: string;
  biasDebrief: boolean;
  workflowChoices: string[];
  workflowDebrief: boolean;
  agenticLevel: string;
  agenticNext: string;
  productsOpen: boolean;
  delegationScenario: string;
  delegationChecks: Record<string, string[]>;
  transferInputs: string;
  transferSteps: string;
  transferControls: string;
  transferHuman: string;
  transferDeliverable: string;
};

export const emptyOptimisation: OptimisationState = {
  activeScene: "opening", openingChoice: "", contextSorts: contextCards.map(() => ""), contextDebrief: false,
  abPrediction: [], abObserved: [], inventedAxis: false, criteria: [], criteriaPrompt: "", criteriaChoice: "", criteriaProof: "",
  biasEffects: [], biasRewrite: "", biasAnswer: "", biasDebrief: false, workflowChoices: workflowCards.map(() => ""), workflowDebrief: false,
  agenticLevel: "", agenticNext: "", productsOpen: false, delegationScenario: "low", delegationChecks: { low: [], medium: [], high: [] },
  transferInputs: "", transferSteps: "", transferControls: "", transferHuman: "", transferDeliverable: "Synthèse",
};

export function migrateOptimisation(saved: Record<string, unknown>): OptimisationState {
  const activeScene = typeof saved.activeScene === "string" && saved.activeScene in sceneMeta ? saved.activeScene as OptimisationScene : "opening";
  return {
    ...emptyOptimisation, ...saved, activeScene,
    contextSorts: Array.isArray(saved.contextSorts) ? contextCards.map((_, i) => String(saved.contextSorts?.[i] || "")) : emptyOptimisation.contextSorts,
    abPrediction: Array.isArray(saved.abPrediction) ? saved.abPrediction.map(String) : [], abObserved: Array.isArray(saved.abObserved) ? saved.abObserved.map(String) : [],
    criteria: Array.isArray(saved.criteria) ? saved.criteria.map(String) : [], biasEffects: Array.isArray(saved.biasEffects) ? saved.biasEffects.map(String) : [],
    workflowChoices: Array.isArray(saved.workflowChoices) ? workflowCards.map((_, i) => String(saved.workflowChoices?.[i] || "")) : emptyOptimisation.workflowChoices,
    delegationChecks: typeof saved.delegationChecks === "object" && saved.delegationChecks ? saved.delegationChecks as Record<string, string[]> : emptyOptimisation.delegationChecks,
  };
}

export function buildCriteriaPrompt(criteria: string[]) {
  return `Optimise le contenu ci-dessous selon les critères suivants : ${criteria.join(", ") || "[choisir deux ou trois critères]"}.\n\nConserve les informations fiables, signale toute limite utile et explique brièvement les arbitrages si les critères entrent en tension.`;
}
