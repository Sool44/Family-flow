import {
  CalendarDays, Utensils, House, Heart, ShoppingBasket, Baby,
  Sparkles, CheckCircle2, Clock3, ChevronRight, Leaf, Menu
} from "lucide-react";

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
          <span className="private-pill"><span className="dot"/> Espace privé</span>
          <button className="avatar" aria-label="Compte parent">P</button>
        </div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">DIMANCHE · VOTRE ESPACE FAMILIAL</p>
          <h1>Un peu plus de douceur<br/><em>dans votre quotidien.</em></h1>
          <p className="intro">Toute votre organisation familiale, au même endroit.</p>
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
          <p>Je peux préparer votre semaine, vos repas ou répartir les tâches. Vous validerez chaque proposition.</p>
          <button className="primary-button" disabled>Assistant IA · bientôt disponible <ChevronRight size={16}/></button>
        </div>
        <div className="sparkle-decoration">✧</div>
      </section>

      <div className="section-heading">
        <div><p className="eyebrow">VOTRE QUOTIDIEN</p><h2>Les espaces de la famille</h2></div>
        <span className="small-note">Tout au même endroit</span>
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

      <section className="bottom-grid">
        <article className="panel">
          <div className="panel-title"><h2>À garder en tête</h2><Clock3 size={18}/></div>
          <div className="empty-state"><div className="empty-icon"><CheckCircle2 size={22}/></div><div><strong>Votre espace est prêt à être configuré.</strong><p>Les événements et tâches apparaîtront ici une fois votre foyer connecté.</p></div></div>
        </article>
        <article className="panel balance-panel">
          <div className="panel-title"><h2>Votre équilibre</h2><Heart size={18}/></div>
          <p className="balance-quote">« Le repos fait aussi partie du programme. »</p>
          <div className="balance-chips"><span>1 h pour maman</span><span>1 h pour papa</span><span>Du temps à deux</span></div>
        </article>
      </section>
      <footer><span>familyflow</span><span>Votre famille, votre rythme. ♡</span></footer>
    </main>
  );
}
