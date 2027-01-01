import {
  CalendarDays, Utensils, House, Heart, ShoppingBasket, Baby, Wallet, Package, Users, Download,
  Sparkles, CheckCircle2, Clock3, ChevronRight, Leaf
} from "lucide-react";
import LocalTaskBoard from "@/components/local-task-board";
import LocalFamilyCalendar from "@/components/local-family-calendar";
import LocalFamilyModules from "@/components/local-family-modules";
import LocalFamilyPlus from "@/components/local-family-plus";

const modules = [
  { icon: CalendarDays, title: "Planning familial", sub: "École, rendez-vous et activités", tag: "Agenda", href: "#agenda" },
  { icon: Utensils, title: "Repas & menus", sub: "Menus halal et batch cooking", tag: "Menus", href: "#repas" },
  { icon: House, title: "Maison", sub: "Entretien et tâches partagées", tag: "Maison", href: "#maison" },
  { icon: ShoppingBasket, title: "Courses & stocks", sub: "Liste commune et budget", tag: "Courses", href: "#courses" },
  { icon: Baby, title: "Routines des enfants", sub: "Matin, soir et affaires", tag: "Routines", href: "#enfants" },
  { icon: Heart, title: "Équilibre familial", sub: "Repos, couple et moments ensemble", tag: "Famille", href: "#moments" },
  { icon: Wallet, title: "Budget familial", sub: "Suivi des dépenses du foyer", tag: "Budget", href: "#budget" },
  { icon: Package, title: "Inventaire", sub: "Stocks et seuils de réapprovisionnement", tag: "Stocks", href: "#stocks" },
  { icon: Users, title: "Membres", sub: "Profils des personnes du foyer", tag: "Famille", href: "#membres" },
  { icon: Download, title: "Sauvegarde", sub: "Exporter et restaurer vos données", tag: "Données", href: "#sauvegarde" }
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
          return <a className="module-card" href={m.href} key={m.title}>
            <div className="module-icon"><Icon size={21}/></div>
            <div className="module-text"><h3>{m.title}</h3><p>{m.sub}</p></div>
            <span className="module-tag">{m.tag}</span>
            <ChevronRight className="module-chevron" size={17}/>
          </a>;
        })}
      </section>

      <div className="section-heading" id="agenda">
        <div><p className="eyebrow">AGENDA · HORS LIGNE</p><h2>Les rendez-vous de la famille</h2></div>
      </div>
      <LocalFamilyCalendar/>

      <div className="section-heading">
        <div><p className="eyebrow">ORGANISATION · HORS LIGNE</p><h2>Vos tâches, même sans Internet</h2></div>
      </div>
      <LocalTaskBoard/>

      <div className="section-heading">
        <div><p className="eyebrow">TOUS VOS ESPACES · HORS LIGNE</p><h2>Le quotidien, au même endroit</h2></div>
      </div>
      <LocalFamilyModules/>
      <div className="section-heading"><div><p className="eyebrow">GESTION AVANCÉE · HORS LIGNE</p><h2>Budget, inventaire et sauvegarde</h2></div></div>
      <LocalFamilyPlus/>

      <section className="bottom-grid">
        <article className="panel">
          <div className="panel-title"><h2>À garder en tête</h2><Clock3 size={18}/></div>
          <div className="empty-state"><div className="empty-icon"><CheckCircle2 size={22}/></div><div><strong>Votre espace est prêt à être configuré.</strong><p>L’agenda, les tâches, les menus, les courses, la maison et les routines sont disponibles hors ligne sur cet appareil.</p></div></div>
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
