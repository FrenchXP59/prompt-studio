"use client";
import React from "react";
import Link from "next/link";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";

export default function Home() {
  return (
    <main className="app-shell">
      <Header />
      <section className="hero-page" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <p className="eyebrow">BIENVENUE SUR PROMPT STUDIO</p>
        <h1>Choisissez votre <em>parcours</em>.</h1>
        <p className="lead">Ateliers guidés pour maîtriser l&apos;intelligence artificielle au quotidien.</p>
        
        <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', width: '100%', maxWidth: '1100px' }}>
          <Link href="/parcours/prompt-engineering?restart=1" style={{ textDecoration: 'none' }}>
            <article className="notion-card" style={{ cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid var(--border)' }}>
              <span className="kicker">PARCOURS 1</span>
              <h2>Prompt Engineering</h2>
              <p>Du besoin flou à l&apos;output maîtrisé. Apprenez à prompter, itérer et contrôler les résultats.</p>
              <div style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 'bold' }}>Démarrer →</div>
            </article>
          </Link>
          
          <Link href="/parcours/optimisation-contenus" style={{ textDecoration: 'none' }}>
            <article className="notion-card" style={{ cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid var(--border)' }}>
              <span className="kicker">PARCOURS 2</span>
              <h2>Optimisation des contenus</h2>
              <p>Du prompt à la méthode de travail : contexte, critères, biais et workflows IA.</p>
              <div style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 'bold' }}>Démarrer →</div>
            </article>
          </Link>

          <Link href="/parcours/agent-immobilier" style={{ textDecoration: 'none' }}>
            <article className="notion-card" style={{ cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid var(--border)' }}>
              <span className="kicker">PARCOURS 3</span>
              <h2>Agent immobilier</h2>
              <p>Annonce, visuel, fond sonore : une méthode ROCOF pour tous les contenus de l&apos;agence, contrôle et simulation certif inclus.</p>
              <div style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 'bold' }}>Démarrer →</div>
            </article>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
