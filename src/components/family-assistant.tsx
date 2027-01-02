"use client";

import { useEffect, useState } from "react";
import { Bot, Send, KeyRound, Utensils, Sparkles, LoaderCircle, ExternalLink, Trash2, Wallet, ShoppingBasket, CalendarDays } from "lucide-react";

type Message = { role: "user" | "assistant"; text: string };
type GeneratedMenu = { meals: { day: string; lunch: string; dinner: string }[]; shopping: { name: string; quantity: string }[] };

const MODEL = "gemini-3.8-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const AGENTS = [
  { id: "family", label: "Assistant famille", icon: Bot, instruction: "Tu coordonnes la vie familiale et transformes les demandes en plan simple, priorisé et réalisable." },
  { id: "halal", label: "Chef halal", icon: Utensils, instruction: "Tu es spécialiste des menus familiaux halal, économiques et adaptés aux enfants." },
  { id: "budget", label: "Coach budget", icon: Wallet, instruction: "Tu aides à gérer le budget familial avec prudence, des calculs clairs et sans inventer de dépenses." },
  { id: "courses", label: "Agent courses", icon: ShoppingBasket, instruction: "Tu organises les courses par rayon, évites les doublons et proposes des listes pratiques." },
  { id: "planning", label: "Coach planning", icon: CalendarDays, instruction: "Tu répartis les tâches et rendez-vous de façon équilibrée et concrète." },
];

const HALAL_RULES = `Tu es l'assistant familial de FamilyFlow. Réponds en français, avec bienveillance et de façon pratique.
Pour toute proposition alimentaire, applique strictement ces règles halal :
- Exclure le porc et tous ses dérivés (jambon, lardons, bacon, saindoux, etc.).
- Exclure les boissons et ingrédients alcoolisés, y compris le vin de cuisson, la bière et les extraits contenant de l'alcool.
- Toute viande, volaille ou charcuterie doit être explicitement certifiée halal. Ne présume jamais qu'une viande est halal.
- En cas de doute sur la gélatine, les enzymes, les bouillons, les sauces ou additifs, signaler qu'il faut vérifier la composition et la certification.
- Privilégier poissons, œufs, légumineuses, légumes et produits clairement compatibles.
- Ne jamais présenter une recette incertaine comme garantie halal.
Pour les menus, fournir des repas variés, ingrédients, étapes simples et une liste de courses regroupée. Respecte les allergies et préférences indiquées. `;

function errorMessage(status: number, message: string) {
  if (status === 400 || status === 401 || status === 403) return "Clé API invalide ou accès refusé. Vérifie la clé et l'accès au modèle dans Google AI Studio.";
  if (status === 429) return "Quota gratuit atteint ou temporairement indisponible. Consulte les limites de ton projet Google AI Studio et réessaie plus tard.";
  if (status >= 500) return "Le service Gemini est momentanément indisponible. Réessaie dans quelques instants.";
  return message || "La demande n'a pas abouti. Réessaie.";
}

export default function FamilyAssistant() {
  const [apiKey, setApiKey] = useState("");
  const [keyReady, setKeyReady] = useState(false);
  const [menuDraft, setMenuDraft] = useState<GeneratedMenu | null>(null);
  const [menuSaved, setMenuSaved] = useState(false);
  useEffect(() => { try { setApiKey(window.localStorage.getItem("familyflow.gemini.apiKey") || ""); } catch {} setKeyReady(true); }, []);
  useEffect(() => { if (!keyReady) return; try { if (apiKey.trim()) window.localStorage.setItem("familyflow.gemini.apiKey", apiKey.trim()); else window.localStorage.removeItem("familyflow.gemini.apiKey"); } catch {} }, [apiKey, keyReady]);
  const [agent, setAgent] = useState("family");
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [people, setPeople] = useState("4");
  const [budget, setBudget] = useState("Économique");
  const [preferences, setPreferences] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showKey, setShowKey] = useState(false);

  async function ask(text: string, isMenu = false) {
    if (!apiKey.trim()) { setError("Ajoute d'abord ta clé API Gemini pour activer l'assistant."); return; }
    if (!text.trim() || loading) return;
    const nextMessages: Message[] = [...messages, { role: "user", text }];
    setMessages(nextMessages);
    setPrompt("");
    setError("");
    setLoading(true);
    try {
      const contents = nextMessages.slice(-12).map(message => ({
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.text }]
      }));
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey.trim() },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: HALAL_RULES + "\n\nSpécialité active : " + (AGENTS.find(item => item.id === agent)?.instruction || AGENTS[0].instruction) }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 4096 }
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(errorMessage(response.status, data?.error?.message));
      const answer = data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!answer) throw new Error("Gemini n'a pas renvoyé de réponse. Essaie une autre formulation.");
      setMessages(current => [...current, { role: "assistant", text: answer }]);
      if (isMenu) {
        try {
          const clean = answer.replace(/^\s*```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "");
          const parsed = JSON.parse(clean) as GeneratedMenu;
          if (!Array.isArray(parsed.meals) || !Array.isArray(parsed.shopping)) throw new Error("Format invalide");
          setMenuDraft(parsed); setMenuSaved(false);
        } catch { setError("Le menu a été généré, mais son format n’a pas permis l’ajout automatique. Réessaie."); }
      }
    } catch (e) {
      setMessages(current => current.slice(0, -1));
      setError(e instanceof Error ? e.message : "Erreur de connexion à Gemini.");
    } finally {
      setLoading(false);
    }
  }

  function generateMenu() {
    const text = `Prépare un menu familial halal sur 7 jours pour ${people} personnes. Budget : ${budget}. Préférences, allergies ou aliments à éviter : ${preferences.trim() || "aucune précision"}. Réponds UNIQUEMENT avec un objet JSON valide, sans markdown ni texte avant/après, sous cette forme exacte : {"meals":[{"day":"Lundi","lunch":"Plat et ingrédients principaux","dinner":"Plat et ingrédients principaux"}],"shopping":[{"name":"Ingrédient","quantity":"quantité"}]}. Fournis exactement 7 jours, déjeuner et dîner, et une liste de courses sans doublons. Viandes certifiées halal uniquement, aucun porc ni alcool.`;
    setMenuDraft(null); setMenuSaved(false); void ask(text, true);
  }

  return <section className="family-assistant panel" id="assistant-ia">
    <div className="panel-title"><h2><Sparkles size={18}/> Assistant IA FamilyFlow</h2><span className="module-count">Gemini · gratuit selon quota</span></div>
    <p className="assistant-description">Un assistant pour organiser la famille, préparer les repas halal, planifier les semaines et trouver des idées au quotidien.</p>

    <div className="gemini-key-box">
      <label className="calendar-label"><span><KeyRound size={14}/> Clé API Gemini</span>
        <div className="gemini-key-row">
          <input type={showKey ? "text" : "password"} value={apiKey} onChange={event => setApiKey(event.target.value)} placeholder="Colle ici ta clé API personnelle" autoComplete="off" />
          <button type="button" className="secondary-button" onClick={() => setShowKey(value => !value)}>{showKey ? "Masquer" : "Afficher"}</button>
        </div>
      </label>
      <p className="module-empty">Crée une clé gratuite sur <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">Google AI Studio <ExternalLink size={11}/></a>. {apiKey ? "Clé enregistrée sur cet appareil : elle sera disponible à la prochaine ouverture." : "Entre ta clé une seule fois : elle sera mémorisée sur cet appareil."}</p>
      {apiKey && <button className="assistant-clear" type="button" onClick={() => { setApiKey(""); setError(""); }}>Effacer la clé de cet appareil</button>}
    </div>

    <div className="halal-menu-box">
      <div className="halal-menu-heading"><Utensils size={18}/><div><strong>Créer un menu halal de 7 jours</strong><span>Sans porc ni alcool · viandes certifiées halal uniquement</span></div></div>
      <div className="halal-menu-fields">
        <label className="calendar-label">Nombre de personnes<input type="number" min="1" max="20" value={people} onChange={event => setPeople(event.target.value)} /></label>
        <label className="calendar-label">Budget<select value={budget} onChange={event => setBudget(event.target.value)}><option>Économique</option><option>Modéré</option><option>Confortable</option></select></label>
        <label className="calendar-label halal-wide">Allergies et préférences<input value={preferences} onChange={event => setPreferences(event.target.value)} placeholder="Ex. sans arachides, enfants difficiles, végétarien..." /></label>
      </div>
      <button className="calendar-submit" type="button" disabled={loading} onClick={generateMenu}><Utensils size={15}/> Générer mon menu halal</button>
    </div>

    {menuDraft && <div className="menu-save-card"><strong>Ton menu est prêt</strong><p>{menuDraft.meals.length} jours et {menuDraft.shopping.length} ingrédients identifiés.</p><button className="calendar-submit" type="button" disabled={menuSaved} onClick={() => { try { const mealKey="familyflow.local.meals.v1", shopKey="familyflow.local.shopping.v1"; const oldMeals=JSON.parse(localStorage.getItem(mealKey)||"[]"); const oldShopping=JSON.parse(localStorage.getItem(shopKey)||"[]"); const makeId=() => typeof crypto!=="undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now())+Math.random(); const nextMeals=menuDraft.meals.map(m=>({id:makeId(),day:m.day,lunch:m.lunch,dinner:m.dinner})); const nextShopping=menuDraft.shopping.map(i=>({id:makeId(),name:i.name,quantity:i.quantity,bought:false})); localStorage.setItem(mealKey,JSON.stringify([...oldMeals.filter((m:{day:string})=>!nextMeals.some(n=>n.day===m.day)),...nextMeals])); localStorage.setItem(shopKey,JSON.stringify([...oldShopping,...nextShopping])); setMenuSaved(true); } catch { setError("Impossible d’enregistrer le menu sur cet appareil."); } }}>{menuSaved ? "Menu et courses ajoutés ✓" : "Ajouter le menu et les courses"}</button><p className="module-empty">Les repas seront enregistrés dans Menus de la semaine et les ingrédients dans Courses.</p></div>}

    <div className="agent-selector" aria-label="Choisir un agent spécialisé">{AGENTS.map(item => { const Icon=item.icon; return <button type="button" key={item.id} className={agent===item.id?"selected":""} onClick={()=>setAgent(item.id)}><Icon size={15}/>{item.label}</button>; })}</div>

    <div className="assistant-chat" aria-live="polite">
      {messages.length === 0 ? <div className="assistant-chat-empty"><Bot size={23}/><p>Bonjour ! Je peux t'aider à organiser la vie familiale. Commence par un menu halal ou pose-moi une question.</p></div> : messages.map((message, index) => <article className={`assistant-message ${message.role}`} key={index}><strong>{message.role === "user" ? "Vous" : (AGENTS.find(item => item.id === agent)?.label || "FamilyFlow")}</strong><p>{message.text}</p></article>)}
      {loading && <div className="assistant-loading"><LoaderCircle size={16}/> Gemini prépare une réponse…</div>}
    </div>
    {error && <p className="assistant-error" role="alert">{error}</p>}
    <form className="assistant-prompt-form" onSubmit={event => { event.preventDefault(); void ask(prompt); }}>
      <input value={prompt} onChange={event => setPrompt(event.target.value)} placeholder="Ex. Organise nos tâches pour cette semaine…" aria-label="Votre question à l'assistant" />
      <button type="submit" disabled={loading || !prompt.trim()} aria-label="Envoyer"><Send size={17}/></button>
    </form>
    {messages.length > 0 && <button className="assistant-clear" type="button" onClick={() => { setMessages([]); setError(""); }}><Trash2 size={13}/> Effacer la conversation</button>}
    <p className="assistant-privacy-note">Confidentialité : seuls les textes que tu envoies sont transmis à Google pour générer une réponse. N'envoie pas de données sensibles. Cette version utilise la clé sur l'appareil pour un usage personnel ; pour une diffusion publique, un serveur sécurisé sera nécessaire.</p>
  </section>;
}
