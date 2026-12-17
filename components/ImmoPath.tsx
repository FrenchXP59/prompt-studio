"use client";

import React, { useEffect, useState } from "react";
import { useParcours } from "../hooks/useParcours";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import { Area, Drawer, Field, FlashCard, Navigation, PageHeading, Quiz } from "./ui";
import {
  ImmoStep, ImmoState, Status, ImageClass, RocofKey, emptyImmo, migrateImmo, immoSteps, statusLabels, agency,
  fiche, ficheBlock, vendorRequest, diagnosticItems, diagnosticDebrief, rocofLetters,
  imageMissions, imageLevers, imageStatements, soundLevers, soundStartPrompt,
  sampleV1, iterationTemplate, v2Example, mandatoryChecks, officialSources, clientFile, musicRights,
  certifCase, certifGrid, libraryTemplates, quizData,
  buildAnnoncePrompt, buildImagePrompt, buildSoundPrompt, buildControlPrompt,
} from "../content/immo";

const storageKey = "prompt-studio:agent-immobilier:v1";
const gamesUrl = "https://panoramaia.horizonduo.net/";

function copyText(text: string) { navigator.clipboard?.writeText(text); }
function toggle(values: string[], value: string) { return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]; }

type Update = <K extends keyof ImmoState>(key: K, value: ImmoState[K]) => void;
type Props = { app: ImmoState; update: Update; go: (step: ImmoStep) => void };

function Takeaway({ children }: { children: React.ReactNode }) { return <aside className="takeaway"><span>À RETENIR</span><strong>{children}</strong></aside>; }
function Next({ text, note, onClick }: { text: string; note: string; onClick: () => void }) {
  return <div className="action-row"><span>{note}</span><button className="primary" onClick={onClick}>{text} <span>→</span></button></div>;
}
function Sources({ items }: { items: { label: string; url: string }[] }) {
  return <ul className="immo-sources">{items.map((item) => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.label} ↗</a></li>)}</ul>;
}

export function ImmoPath({ restart = false }: { restart?: boolean }) {
  const { app, update } = useParcours<ImmoState>(storageKey, emptyImmo, migrateImmo, [], restart);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [quizId, setQuizId] = useState<number | null>(null);
  const go = (step: ImmoStep) => { update("activeStep", step); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return <div className="parcours-wrapper immo-path">
    <Header onRestart={() => { window.location.href = "/parcours/agent-immobilier?restart=1"; }} onResourcesOpen={() => setResourcesOpen(true)} />
    <Navigation steps={immoSteps} activeStep={app.activeStep} onGo={(id) => go(id as ImmoStep)} />

    {app.activeStep === "mission" && <Mission go={go} />}
    {app.activeStep === "sources" && <SourcesStep app={app} update={update} go={go} openQuiz={() => setQuizId(0)} />}
    {app.activeStep === "annonce" && <Annonce app={app} update={update} go={go} />}
    {app.activeStep === "image" && <ImageStep app={app} update={update} go={go} openQuiz={() => setQuizId(1)} />}
    {app.activeStep === "son" && <SoundStep app={app} update={update} go={go} />}
    {app.activeStep === "iteration" && <Iteration app={app} update={update} go={go} />}
    {app.activeStep === "controle" && <Control app={app} update={update} go={go} openQuiz={() => setQuizId(2)} />}
    {app.activeStep === "certif" && <Certif app={app} update={update} go={go} />}
    {app.activeStep === "capitaliser" && <Capitaliser app={app} update={update} />}

    {resourcesOpen && <Resources onClose={() => setResourcesOpen(false)} />}
    {quizId !== null && <Quiz data={quizData[quizId as keyof typeof quizData]} onClose={() => setQuizId(null)} />}
    <Footer />
  </div>;
}

function Mission({ go }: { go: (step: ImmoStep) => void }) {
  return <section className="hero-page">
    <p className="eyebrow">PARCOURS AGENT IMMOBILIER · PROMPT ENGINEERING</p>
    <h1>Une méthode, <em>tous les contenus de l’agence.</em></h1>
    <p className="lead">Annonce, visuel, fond sonore, post : on change de vocabulaire, pas de méthode. ROCOF pour demander, l’itération pour améliorer, le contrôle avant de diffuser.</p>
    <div className="mission-card">
      <div>
        <span className="kicker">MISSION DE LA MATINÉE</span>
        <h2>{agency} <small className="fictive">agence fictive</small></h2>
        <p>Un T3 vient d’entrer en mandat. Préparez l’annonce, le visuel et le fond sonore de la vidéo, sans rien inventer et dans le respect des mentions obligatoires.</p>
      </div>
      <div className="rocof-mini" aria-label="Rappel ROCOF">
        {rocofLetters.map((item) => <div key={item.key}><b>{item.letter}</b><span>{item.label}</span></div>)}
      </div>
    </div>
    <div className="mission-grid">
      <article className="notion-card">
        <span className="kicker">LE REPÈRE DU JOUR</span>
        <h2>L’IA rédige. L’agent signe.</h2>
        <p>Une annonce trompeuse ou incomplète engage l’agence, pas l’outil. L’IA fait gagner du temps sur la rédaction ; la vérification reste un geste professionnel.</p>
      </article>
      <article className="notion-card">
        <span className="kicker">LES 3 CONTENUS</span>
        <ul className="immo-list">
          <li><b>Texte</b> : l’annonce de vente du T3</li>
          <li><b>Image</b> : carte de vœux 2027 ou visuel « nouveau mandat »</li>
          <li><b>Son</b> : fond musical d’une vidéo de visite</li>
        </ul>
        <a className="text-button" href={gamesUrl} target="_blank" rel="noopener noreferrer">Ouvrir les jeux IA Explorer ↗</a>
      </article>
    </div>
    <Next text="Découvrir le dossier du T3" note="Toutes les données du parcours sont fictives." onClick={() => go("sources")} />
  </section>;
}

function SourcesStep({ app, update, go, openQuiz }: Props & { openQuiz: () => void }) {
  const cycle = (index: number) => {
    const order: Status[] = ["", "confirmé", "à clarifier", "ne pas inventer"];
    const values = [...app.diagnostic];
    values[index] = order[(order.indexOf(values[index]) + 1) % order.length];
    update("diagnostic", values);
    update("diagnosticReviewed", false);
  };
  return <section className="page-grid">
    <PageHeading eyebrow="LAB TEXTE · FICHE & DEMANDE" title="Avant le prompt : qu’a-t-on le droit d’écrire ?" text="Le vendeur exprime un souhait commercial. La fiche du bien contient les faits. Le C de ROCOF, c’est la fiche, pas le souhait." />
    <div className="two-col">
      <article className="document dark"><span>DOCUMENT A · DEMANDE DU VENDEUR</span><p>{vendorRequest}</p></article>
      <article className="document"><span>DOCUMENT B · FICHE DU BIEN</span><ul>{fiche.map((line) => <li key={line}>{line}</li>)}</ul></article>
    </div>
    <section className="activity-card">
      <span className="kicker">VOTRE ACTION</span>
      <h2>Classez les six affirmations.</h2>
      <p>Cliquez jusqu’au bon statut. Question à se poser : « Quelle ligne de la fiche le prouve ? »</p>
      <div className="legend"><span><b>Confirmé</b> · la fiche l’affirme</span><span><b>À vérifier</b> · utile, mais absent de la fiche</span><span><b>À écarter</b> · faux, trompeur ou interdit</span></div>
      <div className="diagnostic-board">
        {diagnosticItems.map((item, index) => <button key={item} className={"diagnostic-item " + app.diagnostic[index].replaceAll(" ", "-")} onClick={() => cycle(index)}>
          <span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p><em>{app.diagnostic[index] ? statusLabels[app.diagnostic[index] as Exclude<Status, "">] : "à classer"}</em>
        </button>)}
      </div>
      <button className="soft" onClick={() => update("diagnosticReviewed", !app.diagnosticReviewed)}>{app.diagnosticReviewed ? "Masquer le débrief" : "Comparer mon diagnostic"}</button>
      {app.diagnosticReviewed && <div className="debrief-grid">
        {diagnosticDebrief.map((item, index) => <article key={item.reason}><b>{String(index + 1).padStart(2, "0")} · {statusLabels[item.status as Exclude<Status, "">]}</b><p>{item.reason}</p></article>)}
      </div>}
      <button className="text-button" onClick={openQuiz}>Mini-défi : fiche ou demande ?</button>
    </section>
    <Next text="Construire l’annonce avec ROCOF" note="Vous savez maintenant ce que l’annonce peut affirmer." onClick={() => go("annonce")} />
  </section>;
}

function Annonce({ app, update, go }: Props) {
  const setLetter = (key: RocofKey, value: string) => update("rocof", { ...app.rocof, [key]: value });
  const filled = rocofLetters.filter((item) => app.rocof[item.key].trim()).length;
  return <section className="page-grid">
    <PageHeading eyebrow="LAB TEXTE · ANNONCE ROCOF" title="Cinq repères pour une annonce pilotée." text="Remplissez chaque lettre avec vos mots. Si vous séchez, l’exemple s’affiche en gris : il servira par défaut." />
    <section className="guided-card">
      <div className="scene-marker"><span>CONSTRUIRE LA DEMANDE</span><small>{filled} lettre{filled > 1 ? "s" : ""} sur 5</small></div>
      <div className="rocof-builder">
        {rocofLetters.map((item) => <label key={item.key} className="rocof-row">
          <b>{item.letter}</b>
          <span><strong>{item.label}</strong><small>{item.question}</small></span>
          <textarea value={app.rocof[item.key]} onChange={(event) => setLetter(item.key, event.target.value)} placeholder={item.example} />
        </label>)}
      </div>
      <div className="button-pair">
        <button className="soft" onClick={() => update("annoncePrompt", buildAnnoncePrompt(app))}>Composer le prompt</button>
      </div>
      {app.annoncePrompt && <>
        <textarea className="prompt-editor" value={app.annoncePrompt} onChange={(event) => update("annoncePrompt", event.target.value)} />
        <button className="copy" onClick={() => copyText(app.annoncePrompt)}>Copier le prompt</button>
        <Area label="Collez ici l’annonce V1 obtenue" value={app.annonceV1} onChange={(value) => update("annonceV1", value)} placeholder="Collez la réponse de l’IA…" />
      </>}
      <details className="inline-help"><summary>Repère ROCOF</summary><p>ROCOF est un point de départ, pas une formule magique. L’essentiel : la fiche dans le Contexte, l’interdiction d’inventer dans les Orientations, et un Format qui prévoit les mentions légales.</p></details>
    </section>
    <Takeaway>Plus le besoin est spécifique, plus il faut expliciter ce que l’on attend.</Takeaway>
    <Next text="Passer au Lab image" note="On garde la V1 : elle servira à l’itération." onClick={() => go("image")} />
  </section>;
}

function ImageStep({ app, update, go, openQuiz }: Props & { openQuiz: () => void }) {
  const mission = imageMissions.find((item) => item.id === app.imageMission) || imageMissions[0];
  const cycleClass = (index: number) => {
    const values: ImageClass[] = ["", "utile", "vague", "décorative"];
    const next = [...app.imageClassifications];
    next[index] = values[(values.indexOf(next[index]) + 1) % values.length];
    update("imageClassifications", next);
  };
  return <section className="page-grid">
    <PageHeading eyebrow="LAB IMAGE · INTENTION VISUELLE" title="Même méthode, autre vocabulaire." text="En image, le Format et les Orientations deviennent : cadrage, lumière, palette, style, composition. Chaque précision doit traduire une décision." />
    <section className="image-lab">
      <span className="kicker">1 · CHOISIR LA MISSION</span>
      <div className="parameter-choice">{imageMissions.map((item) => <button key={item.id} className={app.imageMission === item.id ? "chosen" : ""} onClick={() => update("imageMission", item.id)}>{item.label}</button>)}</div>
      <span className="kicker">2 · TESTER UN PROMPT PAUVRE</span>
      <blockquote>{mission.start}</blockquote>
      <button className="copy" onClick={() => copyText(mission.start)}>Copier le prompt de départ</button>
      <Area label="Qu’est-ce que le modèle a décidé à votre place ?" value={app.imageObservation} onChange={(value) => update("imageObservation", value)} placeholder="Ex. style, couleurs, texte illisible, décor générique…" />
      <span className="kicker">3 · UTILE, VAGUE OU DÉCORATIF ?</span>
      <div className="statement-grid">{imageStatements.map((item, index) => <button key={item.text} className={"statement " + app.imageClassifications[index].replaceAll("é", "e")} onClick={() => cycleClass(index)}><span>{item.text}</span><em>{app.imageClassifications[index] || "cliquer pour classer"}</em></button>)}</div>
      <details className="inline-help"><summary>Voir le débrief</summary><p>Utile : un choix concret (lumière, format, espace pour le titre). Vague : une intention sans décision (« joli », « donne envie »). Décoratif : des mots qui allongent le prompt sans l’orienter.</p></details>
      <span className="kicker">4 · COMPOSER LA V2</span>
      <div className="flash-grid">{imageLevers.slice(0, 3).map((lever) => <FlashCard key={lever.id} title={lever.group} text={lever.label} />)}</div>
      <div className="lever-grid">{imageLevers.map((lever) => <button key={lever.id} className={app.imageLevers.includes(lever.id) ? "chosen" : ""} onClick={() => update("imageLevers", toggle(app.imageLevers, lever.id))}><small>{lever.group}</small>{lever.label}</button>)}</div>
      <button className="soft" onClick={() => update("imagePrompt", buildImagePrompt(app))}>Composer le prompt image</button>
      {app.imagePrompt && <><textarea className="prompt-editor" value={app.imagePrompt} onChange={(event) => update("imagePrompt", event.target.value)} /><button className="copy" onClick={() => copyText(app.imagePrompt)}>Copier le prompt image</button></>}
      <Area label="V1 / V2 : qu’est-ce qui est maintenant choisi volontairement ?" value={app.imageCompare} onChange={(value) => update("imageCompare", value)} placeholder="Ex. la lumière, l’espace pour le titre, la palette…" />
      <div className="warning-card"><b>Règle métier</b><p>Ne demandez jamais à une IA d’embellir la photo d’un bien réel (ciel, pièces, vue, état). Un visuel de communication, oui ; une photo de bien modifiée, non : elle peut rendre l’annonce trompeuse.</p></div>
      <button className="text-button" onClick={openQuiz}>Mini-défi : la consigne utile</button>
    </section>
    <Next text="Passer au Lab son & vidéo" note="Le texte du visuel s’ajoute ensuite dans un outil de mise en page." onClick={() => go("son")} />
  </section>;
}

function SoundStep({ app, update, go }: Props) {
  return <section className="page-grid">
    <PageHeading eyebrow="LAB SON & VIDÉO" title="ROCOF fonctionne aussi pour la musique." text="Un prompt musical décrit un usage, un genre, un tempo, des instruments, une ambiance et une structure. Comme pour l’image : chaque mot doit être une décision." />
    <section className="image-lab">
      <span className="kicker">1 · LE PROMPT PAUVRE</span>
      <blockquote>{soundStartPrompt}</blockquote>
      <p>Testez-le dans l’outil musical disponible. Qu’a-t-il choisi seul : voix ou pas, durée, style, énergie ?</p>
      <span className="kicker">2 · CHOISIR LES LEVIERS</span>
      <div className="lever-grid">{soundLevers.map((lever) => <button key={lever.id} className={app.soundLevers.includes(lever.id) ? "chosen" : ""} onClick={() => update("soundLevers", toggle(app.soundLevers, lever.id))}><small>{lever.group}</small>{lever.label}</button>)}</div>
      <button className="soft" onClick={() => update("soundPrompt", buildSoundPrompt(app))}>Composer le prompt musical</button>
      {app.soundPrompt && <><textarea className="prompt-editor short" value={app.soundPrompt} onChange={(event) => update("soundPrompt", event.target.value)} /><button className="copy" onClick={() => copyText(app.soundPrompt)}>Copier le prompt musical</button></>}
      <Area label="Ce que j’observe entre la V1 et la V2" value={app.soundObservation} onChange={(value) => update("soundObservation", value)} placeholder="Ex. la voix a disparu, le tempo colle mieux aux images…" />
      <span className="kicker">3 · LA QUESTION QUI COMPTE : AI-JE LE DROIT DE L’UTILISER ?</span>
      <div className="parameter-choice"><span>Une vidéo d’annonce publiée par l’agence, c’est un usage…</span>{["personnel", "commercial"].map((item) => <button key={item} className={app.rightsAnswer === item ? "chosen" : ""} onClick={() => update("rightsAnswer", item)}>{item}</button>)}</div>
      {app.rightsAnswer && <div className="warning-card"><b>{app.rightsAnswer === "commercial" ? "Exact : c’est un usage commercial." : "Non : une vidéo qui promeut un bien en vente est un usage commercial."}</b>
        <p>Exemple vérifié avec Suno : les morceaux créés avec l’offre gratuite sont réservés à un usage personnel et non commercial ; les droits d’usage commercial concernent les morceaux créés pendant un abonnement payant, sans effet rétroactif. Chaque outil a ses propres conditions : on les lit avant de publier.</p>
        <Sources items={musicRights} />
      </div>}
      <details className="inline-help"><summary>Et la vidéo générée ?</summary><p>Même logique : sujet, mouvement de caméra, durée, ambiance, format (vertical pour les réseaux). Même règle métier : jamais de vidéo générée présentée comme le bien réel.</p></details>
    </section>
    <Takeaway>On change de vocabulaire, pas de méthode. Et on vérifie les droits avant de publier.</Takeaway>
    <Next text="Revenir à l’annonce : itérer" note="On retourne au texte pour l’améliorer, puis le contrôler." onClick={() => go("iteration")} />
  </section>;
}

function Iteration({ app, update, go }: Props) {
  const v1 = app.annonceV1.trim() || sampleV1;
  const prepare = () => {
    update("iterationPrompt", app.iterationPrompt.trim() || iterationTemplate.replace("[coller ici la V1]", v1));
    update("iterationRevealed", true);
  };
  return <section className="page-grid">
    <PageHeading eyebrow="LAB TEXTE · ITÉRATION" title="Le vrai pouvoir : itérer." text="Une bonne itération dit à l’IA ce qu’elle doit conserver ET ce qu’elle doit modifier, sans repartir de zéro." />
    <section className="iteration-layout">
      <article className="v1-card">
        <span className="kicker">V1 À OBSERVER</span><h2>L’annonce obtenue</h2>
        <textarea value={v1} onChange={(event) => update("annonceV1", event.target.value)} aria-label="Annonce V1" />
        {!app.annonceV1.trim() && <small>Exemple de secours : une V1 typique, séduisante… et truffée de problèmes.</small>}
      </article>
      <article className="guided-card compact-card">
        <span className="kicker">VOTRE RETOUR</span><h2>Qu’est-ce qui vous gêne ?</h2>
        <Field label="À conserver" value={app.iterationKeep} onChange={(value) => update("iterationKeep", value)} placeholder="Ex. ton chaleureux, balcon mis en avant…" />
        <Field label="À modifier" value={app.iterationModify} onChange={(value) => update("iterationModify", value)} placeholder="Ex. supprimer les superlatifs, signaler la salle d’eau…" />
        <Field label="À vérifier" value={app.iterationVerify} onChange={(value) => update("iterationVerify", value)} placeholder="Ex. distance à la plage, mentions obligatoires…" />
        <button className="primary" onClick={prepare}>Préparer l’instruction <span>→</span></button>
      </article>
      {app.iterationRevealed && <article className="v2-card">
        <span className="kicker">TESTER UNE V2</span><h2>Une instruction précise, puis un nouveau test.</h2>
        <textarea value={app.iterationPrompt} onChange={(event) => update("iterationPrompt", event.target.value)} />
        <button className="copy" onClick={() => copyText(app.iterationPrompt)}>Copier l’instruction</button>
        <Area label="Collez ici votre V2" value={app.annonceV2} onChange={(value) => update("annonceV2", value)} placeholder="Collez la V2 obtenue…" />
        {app.annonceV2.trim() && <details className="reference"><summary>Comparer à une proposition de référence</summary><pre>{v2Example}</pre></details>}
      </article>}
    </section>
    <Next text="Contrôler la V2" note="La référence n’apparaît qu’après votre propre essai." onClick={() => go("controle")} />
  </section>;
}

function Control({ app, update, go, openQuiz }: Props & { openQuiz: () => void }) {
  const prompt = app.controlPrompt || buildControlPrompt(app);
  const flagged = app.clientFlags.filter(Boolean).length;
  return <section className="page-grid">
    <PageHeading eyebrow="LAB TEXTE · CONTRÔLE" title="Votre réponse est-elle vraiment bonne ?" text="Deux contrôles avant toute diffusion : la conformité de l’annonce, et la confidentialité de ce que vous avez confié à l’IA." />
    <section className="activity-card">
      <span className="kicker">1 · LES MENTIONS OBLIGATOIRES</span>
      <h2>Cochez ce qui figure dans votre V2.</h2>
      <div className="check-list">{mandatoryChecks.map((item) => <label key={item.id}><input type="checkbox" checked={app.mandatoryChecked.includes(item.id)} onChange={() => update("mandatoryChecked", toggle(app.mandatoryChecked, item.id))} /><span>{item.label}</span></label>)}</div>
      <p className="micro-note">{app.mandatoryChecked.length} / {mandatoryChecks.length} mentions présentes. Une IA à qui on ne fournit pas ces éléments les oublie très souvent.</p>
      <Sources items={officialSources} />
    </section>
    <section className="control-layout">
      <article className="control-card">
        <span className="kicker">PROMPT DE CONTRÔLE</span><h2>L’IA aide à relire. Elle ne valide pas.</h2>
        <textarea value={prompt} onChange={(event) => update("controlPrompt", event.target.value)} />
        <button className="copy" onClick={() => copyText(prompt)}>Copier le prompt de contrôle</button>
      </article>
      <article className="example-card">
        <span className="kicker">DÉCISION HUMAINE</span><h2>Et maintenant, je diffuse ?</h2>
        <div className="decision-area">{(["Exploitable", "À corriger ou vérifier", "À ne pas diffuser"] as const).map((item) => <button key={item} className={app.qualityDecision === item ? "chosen" : ""} onClick={() => update("qualityDecision", item)}>{item}</button>)}</div>
      </article>
    </section>
    <section className="activity-card">
      <span className="kicker">2 · CONFIDENTIALITÉ</span>
      <h2>Avant de coller une fiche client dans une IA : que faut-il retirer ?</h2>
      <p>Fiche fictive d’une cliente acquéreuse. Cliquez sur les éléments à retirer ou à généraliser.</p>
      <div className="token-board">{clientFile.map((item, index) => <button key={item.text} className={app.clientFlags[index] ? "flagged" : ""} onClick={() => { const next = [...app.clientFlags]; next[index] = !next[index]; update("clientFlags", next); update("clientReviewed", false); }}>{item.text}</button>)}</div>
      <button className="soft" onClick={() => update("clientReviewed", !app.clientReviewed)}>{app.clientReviewed ? "Masquer le débrief" : `Vérifier (${flagged} sélectionné${flagged > 1 ? "s" : ""})`}</button>
      {app.clientReviewed && <div className="debrief-grid">{clientFile.map((item, index) => <article key={item.text} className={item.personal === app.clientFlags[index] ? "ok" : "ko"}><b>{item.personal ? "À retirer" : "Peut rester"}{item.personal === app.clientFlags[index] ? " ✓" : " ✗"}</b><p>{item.text} — {item.why}</p></article>)}</div>}
      <button className="text-button" onClick={openQuiz}>Mini-défi : que transmettre à l’IA ?</button>
    </section>
    <Next text="Passer à la simulation certif" note="Le contrôle rend les écarts visibles ; c’est l’agent qui décide." onClick={() => go("certif")} />
  </section>;
}

function Timer({ start, onStart }: { start: number | null; onStart: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { if (start === null) return; const id = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(id); }, [start]);
  if (start === null) return <button className="primary" onClick={onStart}>Lancer le chrono (15 min) <span>→</span></button>;
  const left = Math.max(0, 15 * 60 - Math.floor((now - start) / 1000));
  return <div className={"timer " + (left === 0 ? "done" : "")}>{left === 0 ? "Temps écoulé : place à l’oral" : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`}</div>;
}

function Certif({ app, update, go }: Props) {
  const setJustif = (key: RocofKey, value: string) => update("certifJustif", { ...app.certifJustif, [key]: value });
  return <section className="page-grid">
    <PageHeading eyebrow="SIMULATION CERTIFICATION" title={certifCase.title} text="Un entraînement au format de l’épreuve : produire un prompt, puis justifier ses choix comme à l’oral." />
    <section className="mission-card">
      <div><span className="kicker">LE CAS</span><p>{certifCase.text}</p><details className="inline-help"><summary>Rappel : la fiche du bien</summary><pre className="fiche-pre">{ficheBlock}</pre></details></div>
      <Timer start={app.certifStarted} onStart={() => update("certifStarted", Date.now())} />
    </section>
    <section className="guided-card">
      <Area label="1 · Prompt du post Facebook" value={app.certifTextPrompt} onChange={(value) => update("certifTextPrompt", value)} placeholder="Votre prompt complet, structuré avec ROCOF…" />
      <Area label="2 · Prompt du visuel" value={app.certifImagePrompt} onChange={(value) => update("certifImagePrompt", value)} placeholder="Format, sujet, lumière, style, espace pour le texte…" />
      <span className="kicker">3 · JUSTIFIER CHAQUE CHOIX (À L’ORAL ENSUITE)</span>
      <div className="rocof-builder">{rocofLetters.map((item) => <label key={item.key} className="rocof-row">
        <b>{item.letter}</b><span><strong>{item.label}</strong><small>Pourquoi ce choix ?</small></span>
        <textarea value={app.certifJustif[item.key]} onChange={(event) => setJustif(item.key, event.target.value)} placeholder={"Ex. j’ai choisi ce " + item.label.toLowerCase() + " parce que…"} />
      </label>)}</div>
    </section>
    <section className="activity-card">
      <span className="kicker">AUTO-ÉVALUATION</span><h2>Ma production coche-t-elle ces critères ?</h2>
      <div className="check-list">{certifGrid.map((item) => <label key={item}><input type="checkbox" checked={app.certifGridChecked.includes(item)} onChange={() => update("certifGridChecked", toggle(app.certifGridChecked, item))} /><span>{item}</span></label>)}</div>
      <p className="micro-note">{app.certifGridChecked.length} / {certifGrid.length}. Grille d’entraînement construite à partir de la compétence évaluée ; les modalités exactes de l’épreuve sont celles communiquées par l’organisme.</p>
    </section>
    <Next text="Capitaliser" note="Le formateur joue le jury : « Pourquoi ce choix ? »" onClick={() => go("capitaliser")} />
  </section>;
}

function Capitaliser({ app, update }: { app: ImmoState; update: Update }) {
  return <section className="page-grid capitalisation-page">
    <PageHeading eyebrow="CAPITALISER" title="Ma bibliothèque de prompts d’agence." text="Ce qui reste stable devient un modèle. Ce qui varie, on le remplace à chaque fois. Le contrôle et la décision restent humains." />
    <div className="library-grid">{libraryTemplates.map((item, index) => <article key={item.title} className="notion-card">
      <span className="kicker">MODÈLE {index + 1}</span><h2>{item.title}</h2>
      <p><b>Stable :</b> {item.stable}</p><p><b>Variable :</b> {item.variable}</p>
      <Area label="Mes ajustements" value={app.libraryNotes[index]} onChange={(value) => { const next = [...app.libraryNotes]; next[index] = value; update("libraryNotes", next); }} placeholder="Ce que je garde, ce que j’ajoute…" />
    </article>)}</div>
    <Field label="Ma prochaine action concrète à l’agence" value={app.nextAction} onChange={(value) => update("nextAction", value)} placeholder="Ex. tester le modèle « annonce » sur mon prochain mandat, puis vérifier les mentions…" />
    <section className="export-panel">
      <div><span className="kicker">MA FICHE</span><h2>Mes prompts, mes contrôles, ma prochaine action.</h2><p>Les données restent sur cet appareil jusqu’à leur export ou leur effacement.</p></div>
      <button className="primary" onClick={() => window.print()}>Exporter / imprimer <span>↗</span></button>
    </section>
  </section>;
}

function Resources({ onClose }: { onClose: () => void }) {
  return <Drawer title="Pour aller plus loin" onClose={onClose}>
    <article className="context-resource"><span className="kicker">MENTIONS OBLIGATOIRES</span><h3>Sources officielles</h3><Sources items={officialSources} /></article>
    <article className="context-resource"><span className="kicker">DROITS MUSICAUX</span><h3>Exemple : Suno</h3><Sources items={musicRights} /></article>
    <div className="resource-list">
      <a href="/resources/pack-fiches-prompt-engineering.pdf" target="_blank" rel="noopener noreferrer">Pack de 4 fiches : ROCOF, itération, contrôle, boîte à outils <small>PDF</small></a>
      <a href={gamesUrl} target="_blank" rel="noopener noreferrer">Jeux IA Explorer <small>WEB</small></a>
    </div>
  </Drawer>;
}
