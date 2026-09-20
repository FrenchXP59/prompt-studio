import React, { useState } from "react";

export function PageHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></div>;
}

export function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return <label className="field"><span>{label}</span><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /></label>;
}

export function Area({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return <label className="area"><span>{label}</span><textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /></label>;
}

export function FlashCard({ title, text }: { title: string; text: string }) {
  const [open, setOpen] = useState(false);
  return <button className={"flash-card " + (open ? "open" : "")} onClick={() => setOpen(!open)}><small>{title}</small><b>{open ? text : "Retourner la carte"}</b><span>{open ? "Masquer" : "Découvrir"}</span></button>;
}

export function Drawer({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <aside className={"drawer " + (wide ? "drawer-wide" : "")} role="dialog" aria-modal="true" aria-label={title}>
        <div className="drawer-top">
          <div><span className="eyebrow">ATELIER</span><h2>{title}</h2></div>
          <button className="modal-close" onClick={onClose} aria-label="Fermer">×</button>
        </div>
        {children}
      </aside>
    </div>
  );
}

export function Quiz({ data, onClose }: { data: { title: string; question: string; options: string[]; answer: number; debrief: string }; onClose: () => void }) {
  const [answer, setAnswer] = useState<number | null>(null);
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="quiz-modal" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose}>×</button>
        <span className="eyebrow">MINI-DÉFI · {data.title}</span>
        <h2>{data.question}</h2>
        <div className="quiz-options">
          {data.options.map((option, index) => (
            <button key={option} className={answer === null ? "" : index === data.answer ? "correct" : answer === index ? "incorrect" : ""} onClick={() => setAnswer(index)}>
              <b>{String.fromCharCode(65 + index)}</b>{option}
            </button>
          ))}
        </div>
        {answer !== null && (
          <div className="quiz-debrief">
            <strong>{answer === data.answer ? "Le raisonnement est juste." : "Regardons le critère décisif."}</strong>
            <p>{data.debrief}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export function Navigation({ steps, activeStep, onGo }: { steps: { id: string; label: string; number: string }[]; activeStep: string; onGo: (id: string) => void }) {
  return (
    <nav className="compact-nav" aria-label="Parcours principal">
      {steps.map((step) => (
        <button key={step.id} className={activeStep === step.id ? "active" : ""} onClick={() => onGo(step.id)}>
          <span>{step.number}</span>{step.label}
        </button>
      ))}
    </nav>
  );
}
