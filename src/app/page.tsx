import {
  CalendarDays, Utensils, House, Heart, ShoppingBasket, Baby,
  Sparkles, CheckCircle2, Clock3, ChevronRight, Leaf
} from "lucide-react";
import LocalTaskBoard from "@/components/local-task-board";
import LocalFamilyCalendar from "@/components/local-family-calendar";

const modules = [
  { icon: CalendarDays, title: "Planning familial", sub: "École, rendez-vous et activités", tag: "À organiser" },
  { icon: Utensils, title: "Repas & menus", sub: "Menus halal et batch cooking", tag: "Cette semaine" },
  { icon: House, title: "Maison", sub: "Entretien et tâches partagées", tag: "À répartir" },
  { icon: ShoppingBasket, title: "Courses & stocks", sub: "Liste commune et budget", tag: "Budget : 100 €" },
  { icon: Baby, title: "Routines des enfants", sub: "Matin, soir et affaires", tag: "À préparer" },
  { icon: Heart, title: "Équilibre familial", sub: "Repos, couple et moments ensemble", tag: "À préserver" }
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="FamilyFlow accueil">
          <span className="brand-mark"><Leaf size={21}/></span>
          <span>familyflow</span>
        </a>
        <div className="top-actions">
          <span className="private-pill"><span className="dot"/> Stockage local</span>
          <span className="avatar" aria-label="Compte parent">P</span>
        </div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">VOTRE ESPACE FAMILIAL · HORS LIGNE</p>
          <h1>Un peu plus de douceur<br/><em>dans votre quotidien.</em></h1>
          <p className="intro">Votre organisation familiale, conservée sur cet appareil.</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="sun"/>
          <div className="plant plant-one">✿</div>
          <div className="plant plant-two">✽</div>
          <div className="art-note">ensemble,<br/>à votre rythme</div>
        </div>
      </section>

      <section className="assistant-card">
        <div className="assistant-icon"><Sparkles size={22}/></div>
        <div className="assistant-copy">
          <p className="eyebrow">VOTRE ASSISTANT FAMILIAL</p>
          <h2>Par quoi commence-t-on ?</h2>
          <p>L'assistant intelligent sera ajouté dans une prochaine version. Vos données locales ne sont pas envoyées à un service externe.</p>
          <button className="primary-button" disabled>Assistant IA · bientôt disponible <ChevronRight size={16}/></button>
        </div>
        <div className="sparkle-decoration">✧</div>
      </section>

      <div className="section-heading">
        <div><p className="eyebrow">VOTRE QUOTIDIEN</p><h2>Les espaces de la famille</h2></div>
        <span className="small-note">Agenda et tâches disponibles</span>
      </div>
      <section className="module-grid">
        {modules.map((m) => {
          const Icon = m.icon;
          return <article className="module-card" key={m.title}>
            <div className="module-icon"><Icon size={21}/></div>
            <div className="module-text"><h3>{m.title}</h3><p>{m.sub}</p></div>
            <span className="module-tag">{m.tag}</span>
            <ChevronRight className="module-chevron" size={17}/>
          </article>;
        })}
      </section>

      <div className="section-heading">
        <div><p className="eyebrow">AGENDA · HORS LIGNE</p><h2>Les rendez-vous de la famille</h2></div>
      </div>
      <LocalFamilyCalendar/>

      <div className="section-heading">
        <div><p className="eyebrow">ORGANISATION · HORS LIGNE</p><h2>Vos tâches, même sans Internet</h2></div>
      </div>
      <LocalTaskBoard/>

      <section className="bottom-grid">
        <article className="panel">
          <div className="panel-title"><h2>À garder en tête</h2><Clock3 size={18}/></div>
          <div className="empty-state"><div className="empty-icon"><CheckCircle2 size={22}/></div><div><strong>Votre espace est prêt à être configuré.</strong><p>L’agenda familial et les petites tâches sont déjà disponibles hors ligne. Les autres espaces seront ajoutés progressivement.</p></div></div>
        </article>
        <article className="panel balance-panel">
          <div className="panel-title"><h2>Votre équilibre</h2><Heart size={18}/></div>
          <p className="balance-quote">« Le repos fait aussi partie du programme. »</p>
          <div className="balance-chips"><span>Du temps pour soi</span><span>Du temps à deux</span></div>
        </article>
      </section>
      <footer><span>familyflow</span><span>Vos données restent sur votre appareil. ♡</span></footer>
    </main>
  );
}
