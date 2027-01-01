"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Wallet, Package, Users, Download, Upload, Trash2, AlertTriangle } from "lucide-react";

type Expense = { id: string; label: string; category: string; amount: number; date: string };
type Stock = { id: string; name: string; quantity: number; minimum: number; unit: string };
type Member = { id: string; name: string; role: string };

const KEYS = {
  expenses: "familyflow.local.expenses.v1",
  stock: "familyflow.local.stock.v1",
  members: "familyflow.local.members.v1",
};
const makeId = () => typeof crypto !== "undefined" && "randomUUID" in crypto
  ? crypto.randomUUID()
  : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const read = <T,>(key: string): T[] => {
  try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
};
const money = (value: number) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);

export default function LocalFamilyPlus() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [stock, setStock] = useState<Stock[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [ready, setReady] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setExpenses(read<Expense>(KEYS.expenses));
    setStock(read<Stock>(KEYS.stock));
    setMembers(read<Member>(KEYS.members));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.expenses, JSON.stringify(expenses)); }, [expenses, ready]);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.stock, JSON.stringify(stock)); }, [stock, ready]);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.members, JSON.stringify(members)); }, [members, ready]);

  const total = useMemo(() => expenses.reduce((sum, item) => sum + item.amount, 0), [expenses]);
  const monthTotal = useMemo(() => {
    const month = new Date().toISOString().slice(0, 7);
    return expenses.filter(item => item.date.startsWith(month)).reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);
  const lowStock = stock.filter(item => item.quantity <= item.minimum);

  function addExpense(form: FormData) {
    const amount = Number(form.get("amount"));
    const label = String(form.get("label") || "").trim();
    if (!label || !Number.isFinite(amount) || amount <= 0) return;
    setExpenses(current => [{ id: makeId(), label, category: String(form.get("category") || "Autre"), amount, date: String(form.get("date") || new Date().toISOString().slice(0, 10)) }, ...current]);
    (document.getElementById("expense-form") as HTMLFormElement | null)?.reset();
  }
  function addStock(form: FormData) {
    const name = String(form.get("name") || "").trim();
    const quantity = Number(form.get("quantity"));
    const minimum = Number(form.get("minimum"));
    if (!name || !Number.isFinite(quantity) || quantity < 0 || !Number.isFinite(minimum) || minimum < 0) return;
    setStock(current => [...current, { id: makeId(), name, quantity, minimum, unit: String(form.get("unit") || "unité") }]);
    (document.getElementById("stock-form") as HTMLFormElement | null)?.reset();
  }
  function addMember(form: FormData) {
    const name = String(form.get("member") || "").trim();
    if (!name) return;
    setMembers(current => [...current, { id: makeId(), name, role: String(form.get("role") || "Membre") }]);
    (document.getElementById("member-form") as HTMLFormElement | null)?.reset();
  }
  function exportBackup() {
    const backup = { format: "familyflow-backup", version: 1, createdAt: new Date().toISOString(), data: Object.fromEntries(Object.keys(localStorage).filter(key => key.startsWith("familyflow.local.")).map(key => [key, localStorage.getItem(key)])) };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = `familyflow-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    link.click(); URL.revokeObjectURL(url);
  }
  async function importBackup(file?: File) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed?.format !== "familyflow-backup" || parsed?.version !== 1 || !parsed.data || typeof parsed.data !== "object") throw new Error("Format invalide");
      const entries = Object.entries(parsed.data).filter(([key, value]) => key.startsWith("familyflow.local.") && typeof value === "string");
      if (!entries.length) throw new Error("Aucune donnée reconnue");
      if (!window.confirm("Restaurer cette sauvegarde ? Les données locales portant les mêmes clés seront remplacées.")) return;
      entries.forEach(([key, value]) => localStorage.setItem(key, value as string));
      setExpenses(read<Expense>(KEYS.expenses)); setStock(read<Stock>(KEYS.stock)); setMembers(read<Member>(KEYS.members));
      window.alert("Sauvegarde restaurée.");
    } catch { window.alert("Impossible de lire cette sauvegarde FamilyFlow."); }
    finally { if (fileRef.current) fileRef.current.value = ""; }
  }

  return <section className="family-modules family-plus">
    <article className="panel family-module" id="budget">
      <div className="panel-title"><h2><Wallet size={18}/> Budget familial</h2><span className="module-count">{money(monthTotal)} ce mois</span></div>
      <p className="module-empty">Dépenses enregistrées : {money(total)} au total · {expenses.length} opération(s).</p>
      <form id="expense-form" className="module-form shopping-form" action={(data) => addExpense(data)}>
        <label className="calendar-label">Dépense<input name="label" placeholder="Ex. pharmacie" required /></label>
        <label className="calendar-label">Montant (€)<input name="amount" type="number" min="0.01" step="0.01" placeholder="0,00" required /></label>
        <label className="calendar-label">Catégorie<select name="category"><option>Courses</option><option>Logement</option><option>Transport</option><option>Enfants</option><option>Santé</option><option>Loisirs</option><option>Autre</option></select></label>
        <label className="calendar-label">Date<input name="date" type="date" defaultValue={new Date().toISOString().slice(0, 10)} /></label>
        <button className="calendar-submit" type="submit">Ajouter</button>
      </form>
      {expenses.length ? <ul className="module-list">{expenses.slice(0, 30).map(item => <li key={item.id}><strong>{item.label}</strong><span>{item.category} · {item.date}</span><b>{money(item.amount)}</b><button className="icon-action" type="button" aria-label="Supprimer" onClick={() => setExpenses(current => current.filter(x => x.id !== item.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Aucune dépense pour le moment.</p>}
    </article>

    <article className="panel family-module" id="stocks">
      <div className="panel-title"><h2><Package size={18}/> Inventaire & alertes</h2><span className="module-count">{lowStock.length} à racheter</span></div>
      <form id="stock-form" className="module-form chore-form" action={(data) => addStock(data)}>
        <label className="calendar-label">Produit<input name="name" placeholder="Ex. lait" required /></label>
        <label className="calendar-label">Quantité actuelle<input name="quantity" type="number" min="0" step="0.1" placeholder="0" required /></label>
        <label className="calendar-label">Seuil d’alerte<input name="minimum" type="number" min="0" step="0.1" placeholder="1" required /></label>
        <label className="calendar-label">Unité<input name="unit" placeholder="paquet, litre…" defaultValue="unité" /></label>
        <button className="calendar-submit" type="submit">Ajouter</button>
      </form>
      {lowStock.length > 0 && <p className="module-alert"><AlertTriangle size={15}/> À racheter : {lowStock.map(item => item.name).join(", ")}</p>}
      {stock.length ? <ul className="module-list">{stock.map(item => <li key={item.id}><strong>{item.name}</strong><span>{item.quantity} {item.unit} · seuil {item.minimum}</span><button type="button" className="text-action" onClick={() => setStock(current => current.map(x => x.id === item.id ? { ...x, quantity: Math.max(0, x.quantity - 1) } : x))}>−1</button><button type="button" className="text-action" onClick={() => setStock(current => current.map(x => x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x))}>+1</button><button className="icon-action" type="button" aria-label="Supprimer" onClick={() => setStock(current => current.filter(x => x.id !== item.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Aucun produit suivi.</p>}
    </article>

    <article className="panel family-module" id="membres">
      <div className="panel-title"><h2><Users size={18}/> Membres de la famille</h2><span className="module-count">{members.length} profil(s)</span></div>
      <form id="member-form" className="module-form moment-form" action={(data) => addMember(data)}>
        <label className="calendar-label">Prénom / nom<input name="member" placeholder="Ex. Camille" required /></label>
        <label className="calendar-label">Rôle<select name="role"><option>Parent</option><option>Enfant</option><option>Proche</option><option>Membre</option></select></label>
        <button className="calendar-submit" type="submit">Ajouter</button>
      </form>
      {members.length ? <ul className="module-list">{members.map(item => <li key={item.id}><strong>{item.name}</strong><span>{item.role}</span><button className="icon-action" type="button" aria-label="Supprimer" onClick={() => setMembers(current => current.filter(x => x.id !== item.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Ajoutez les personnes qui composent votre foyer.</p>}
    </article>

    <article className="panel family-module" id="sauvegarde">
      <div className="panel-title"><h2><Download size={18}/> Sauvegarde & restauration</h2></div>
      <p className="module-empty">Exportez les données FamilyFlow enregistrées sur cet appareil dans un fichier JSON. Vous pourrez le réimporter sur cet appareil ou un autre.</p>
      <div className="backup-actions"><button className="calendar-submit" type="button" onClick={exportBackup}><Download size={15}/> Télécharger ma sauvegarde</button><button className="secondary-button" type="button" onClick={() => fileRef.current?.click()}><Upload size={15}/> Restaurer un fichier</button><input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={event => importBackup(event.target.files?.[0])}/></div>
      <p className="module-empty">Conseil : faites une sauvegarde avant de changer de téléphone ou de désinstaller l’application.</p>
    </article>
  </section>;
}
