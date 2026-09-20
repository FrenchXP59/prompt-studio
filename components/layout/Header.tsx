import React from "react";
import Link from "next/link";

type HeaderProps = {
  onPlaygroundOpen?: () => void;
  onResourcesOpen?: () => void;
  onRestart?: () => void;
};

export function Header({ onPlaygroundOpen, onResourcesOpen, onRestart }: HeaderProps) {
  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="Retour à l&apos;accueil">
        <span className="brand-mark">P</span>
        <span>Prompt Studio <small>atelier guidé</small></span>
      </Link>
      <div className="header-actions">
        {onRestart && <button className="quiet-button" onClick={onRestart}>Recommencer</button>}
        {onPlaygroundOpen && <button className="quiet-button" onClick={onPlaygroundOpen}>Expériences facultatives</button>}
        {onResourcesOpen && <button className="quiet-button" onClick={onResourcesOpen}>Pour aller plus loin</button>}
      </div>
    </header>
  );
}
