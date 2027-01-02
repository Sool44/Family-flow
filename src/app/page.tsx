"use client";

import { useState } from "react";
import { CalendarDays, Utensils, House, ShoppingBasket, Wallet, Sparkles, CheckCircle2, ChevronRight, Leaf, LayoutDashboard, CalendarCheck, Bot, MoreHorizontal } from "lucide-react";
import LocalTaskBoard from "@/components/local-task-board";
import LocalFamilyCalendar from "@/components/local-family-calendar";
import LocalFamilyModules from "@/components/local-family-modules";
import LocalFamilyPlus from "@/components/local-family-plus";
import FamilyAssistant from "@/components/family-assistant";

type Tab = "home" | "assistant" | "planning" | "maison" | "plus";
const nav: {id:Tab;label:string;icon:typeof LayoutDashboard}[] = [
  {id:"home",label:"Accueil",icon:LayoutDashboard},{id:"assistant",label:"Assistant",icon:Bot},
  {id:"planning",label:"Planning",icon:CalendarCheck},{id:"maison",label:"Maison",icon:House},{id:"plus",label:"Plus",icon:MoreHorizontal}
];

export default function Home() {
  const [tab,setTab] = useState<Tab>("home");
  const go = (next:Tab) => { setTab(next); window.scrollTo({top:0,behavior:"smooth"}); };
  return <main className="app-shell">
    <header className="app-topbar">
      <a className="brand" href="/" onClick={e=>{e.preventDefault();go("home");}}><span className="brand-mark"><Leaf size={20}/></span><span>familyflow</span></a>
      <span className="private-pill"><span className="dot"/> Vos données restent ici</span>
    </header>
    <div className="app-content">
      {tab === "home" && <>
        <section className="home-hero"><div><p className="eyebrow">VOTRE ESPACE FAMILIAL</p><h1>Bonjour,<br/><em>on s’organise ?</em></h1><p className="intro">Toute la famille, au même endroit. À votre rythme.</p></div><div className="hero-art" aria-hidden="true"><span>✿</span><span>✽</span></div></section>
        <button className="agent-launch" onClick={()=>go("assistant")}><span className="agent-launch-icon"><Sparkles size={22}/></span><span><strong>Votre assistant familial</strong><small>Menus halal, courses, budget et organisation : dites-lui ce qu’il faut faire.</small></span><ChevronRight size={19}/></button>
        <div className="home-section-title"><div><p className="eyebrow">VOTRE JOURNÉE</p><h2>Accès rapide</h2></div><span>Choisissez un espace</span></div>
        <div className="quick-grid">
          <button onClick={()=>go("planning")}><span className="quick-icon"><CalendarDays/></span><strong>Planning</strong><small>Agenda & tâches</small></button>
          <button onClick={()=>go("maison")}><span className="quick-icon peach"><Utensils/></span><strong>Repas halal</strong><small>Menus & routines</small></button>
          <button onClick={()=>go("maison")}><span className="quick-icon lilac"><ShoppingBasket/></span><strong>Courses</strong><small>Liste & maison</small></button>
          <button onClick={()=>go("plus")}><span className="quick-icon gold"><Wallet/></span><strong>Budget</strong><small>Dépenses & stocks</small></button>
        </div>
        <section className="today-note"><CheckCircle2 size={20}/><div><strong>Un quotidien plus simple</strong><p>Ajoutez vos rendez-vous et tâches dans Planning, puis retrouvez vos outils dans Maison et Plus.</p></div></section>
      </>}
      {tab === "assistant" && <><div className="page-intro"><p className="eyebrow">VOTRE ÉQUIPE À LA MAISON</p><h1>Comment puis-je<br/><em>vous aider ?</em></h1><p>Choisissez un spécialiste ou posez votre question à l’assistant familial.</p></div><FamilyAssistant/></>}
      {tab === "planning" && <><div className="page-intro"><p className="eyebrow">S’ORGANISER ENSEMBLE</p><h1>Le planning<br/><em>de la famille.</em></h1><p>Les rendez-vous et les tâches, même sans Internet.</p></div><div className="content-stack"><LocalFamilyCalendar/><LocalTaskBoard/></div></>}
      {tab === "maison" && <><div className="page-intro"><p className="eyebrow">LE QUOTIDIEN</p><h1>La maison,<br/><em>tout simplement.</em></h1><p>Repas halal, courses, routines et moments en famille.</p></div><LocalFamilyModules/></>}
      {tab === "plus" && <><div className="page-intro"><p className="eyebrow">GARDER LE CAP</p><h1>Les outils<br/><em>du foyer.</em></h1><p>Budget, inventaire, membres et sauvegarde de vos données.</p></div><LocalFamilyPlus/></>}
    </div>
    <nav className="bottom-navigation" aria-label="Navigation principale">
      {nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={tab===item.id?"active":""} onClick={()=>go(item.id)} aria-current={tab===item.id?"page":undefined}><Icon size={19}/><span>{item.label}</span></button>;})}
    </nav>
  </main>;
}
