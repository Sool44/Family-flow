"use client";

import { FormEvent, useEffect, useState } from "react";
import { Baby, Check, Heart, House, Plus, ShoppingBasket, Trash2, Utensils } from "lucide-react";

type Meal = { id: string; day: string; lunch: string; dinner: string };
type ShoppingItem = { id: string; name: string; quantity: string; bought: boolean };
type Chore = { id: string; title: string; person: string; frequency: string; done: boolean };
type Routine = { id: string; child: string; moment: string; title: string; done: boolean };
type FamilyMoment = { id: string; title: string; date: string; note: string };

const KEYS = {
  meals: "familyflow.local.meals.v1",
  shopping: "familyflow.local.shopping.v1",
  chores: "familyflow.local.chores.v1",
  routines: "familyflow.local.routines.v1",
  moments: "familyflow.local.moments.v1",
};
const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

function readList<T,>(key: string): T[] {
  try {
    const value = window.localStorage.getItem(key);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed as T[] : [];
  } catch { return []; }
}

export default function LocalFamilyModules() {
  const [ready, setReady] = useState(false);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [shopping, setShopping] = useState<ShoppingItem[]>([]);
  const [chores, setChores] = useState<Chore[]>([]);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [moments, setMoments] = useState<FamilyMoment[]>([]);
  const [mealDay, setMealDay] = useState("Lundi");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [choreTitle, setChoreTitle] = useState("");
  const [chorePerson, setChorePerson] = useState("");
  const [frequency, setFrequency] = useState("Chaque semaine");
  const [child, setChild] = useState("");
  const [momentOfDay, setMomentOfDay] = useState("Matin");
  const [routineTitle, setRoutineTitle] = useState("");
  const [familyMoment, setFamilyMoment] = useState("");
  const [momentDate, setMomentDate] = useState("");

  useEffect(() => {
    setMeals(readList<Meal>(KEYS.meals));
    setShopping(readList<ShoppingItem>(KEYS.shopping));
    setChores(readList<Chore>(KEYS.chores));
    setRoutines(readList<Routine>(KEYS.routines));
    setMoments(readList<FamilyMoment>(KEYS.moments));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const values: [string, unknown][] = [
      [KEYS.meals, meals], [KEYS.shopping, shopping], [KEYS.chores, chores],
      [KEYS.routines, routines], [KEYS.moments, moments],
    ];
    values.forEach(([key, value]) => {
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* Keep current session usable. */ }
    });
  }, [ready, meals, shopping, chores, routines, moments]);

  function addMeal(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!lunch.trim() && !dinner.trim()) return;
    setMeals((list) => [...list.filter((m) => m.day !== mealDay), {
      id: crypto.randomUUID(), day: mealDay, lunch: lunch.trim(), dinner: dinner.trim(),
    }]);
    setLunch(""); setDinner("");
  }
  function addShopping(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!itemName.trim()) return;
    setShopping((list) => [...list, { id: crypto.randomUUID(), name: itemName.trim(), quantity: quantity.trim() || "1", bought: false }]);
    setItemName(""); setQuantity("1");
  }
  function addChore(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!choreTitle.trim()) return;
    setChores((list) => [...list, { id: crypto.randomUUID(), title: choreTitle.trim(), person: chorePerson.trim(), frequency, done: false }]);
    setChoreTitle(""); setChorePerson("");
  }
  function addRoutine(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!routineTitle.trim()) return;
    setRoutines((list) => [...list, { id: crypto.randomUUID(), child: child.trim() || "Enfant", moment: momentOfDay, title: routineTitle.trim(), done: false }]);
    setRoutineTitle("");
  }
  function addFamilyMoment(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!familyMoment.trim()) return;
    setMoments((list) => [...list, { id: crypto.randomUUID(), title: familyMoment.trim(), date: momentDate, note: "" }]);
    setFamilyMoment(""); setMomentDate("");
  }

  return (
    <div className="family-modules">
      <section className="panel family-module" id="repas">
        <div className="panel-title"><h2><Utensils size={17}/> Menus de la semaine</h2><span className="module-count">{meals.length}/7 jours</span></div>
        <p className="local-hint">Notez les repas prévus. Vous pouvez adapter le menu chaque semaine.</p>
        <form className="module-form meal-form" onSubmit={addMeal}>
          <label className="calendar-field"><span>Jour</span><select value={mealDay} onChange={(e) => setMealDay(e.target.value)}>{days.map((d) => <option key={d}>{d}</option>)}</select></label>
          <label className="calendar-field"><span>Déjeuner</span><input value={lunch} onChange={(e) => setLunch(e.target.value)} placeholder="Ex. Salade composée" maxLength={100}/></label>
          <label className="calendar-field"><span>Dîner</span><input value={dinner} onChange={(e) => setDinner(e.target.value)} placeholder="Ex. Soupe et tartines" maxLength={100}/></label>
          <button className="calendar-submit" type="submit" disabled={!lunch.trim() && !dinner.trim()}><Plus size={16}/> Enregistrer</button>
        </form>
        {meals.length ? <ul className="module-list">{days.filter((d) => meals.some((m) => m.day === d)).map((d) => { const m = meals.find((x) => x.day === d)!; return <li key={m.id}><strong>{d}</strong><span>Midi : {m.lunch || "—"} · Soir : {m.dinner || "—"}</span><button className="task-delete" aria-label="Supprimer le menu" onClick={() => setMeals((list) => list.filter((x) => x.id !== m.id))}><Trash2 size={15}/></button></li>; })}</ul> : <p className="module-empty">Aucun menu planifié pour le moment.</p>}
      </section>

      <section className="panel family-module" id="courses">
        <div className="panel-title"><h2><ShoppingBasket size={17}/> Courses & stocks</h2><span className="module-count">{shopping.filter((i) => i.bought).length}/{shopping.length} achetés</span></div>
        <p className="local-hint">Une liste simple pour préparer les courses, avec quantités et cases à cocher.</p>
        <form className="module-form shopping-form" onSubmit={addShopping}>
          <label className="calendar-field"><span>Article</span><input value={itemName} onChange={(e) => setItemName(e.target.value)} placeholder="Ex. Lait" maxLength={80}/></label>
          <label className="calendar-field"><span>Quantité</span><input value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="1" maxLength={30}/></label>
          <button className="calendar-submit" type="submit" disabled={!itemName.trim()}><Plus size={16}/> Ajouter</button>
        </form>
        {shopping.length ? <ul className="module-list">{shopping.map((item) => <li key={item.id} className={item.bought ? "module-done" : ""}><button className="task-check" aria-label="Changer le statut" onClick={() => setShopping((list) => list.map((x) => x.id === item.id ? {...x, bought: !x.bought} : x))}><Check size={14}/></button><strong>{item.name}</strong><span>{item.quantity}</span><button className="task-delete" aria-label="Supprimer l'article" onClick={() => setShopping((list) => list.filter((x) => x.id !== item.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Votre liste de courses est vide.</p>}
        {shopping.length > 0 && <button className="text-action" type="button" onClick={() => setShopping((list) => list.filter((i) => !i.bought))}>Retirer les articles achetés</button>}
      </section>

      <section className="panel family-module" id="maison">
        <div className="panel-title"><h2><House size={17}/> Organisation de la maison</h2><span className="module-count">{chores.filter((c) => c.done).length}/{chores.length} faites</span></div>
        <p className="local-hint">Répartissez les tâches et choisissez leur fréquence.</p>
        <form className="module-form chore-form" onSubmit={addChore}>
          <label className="calendar-field"><span>Tâche</span><input value={choreTitle} onChange={(e) => setChoreTitle(e.target.value)} placeholder="Ex. Aspirer le salon" maxLength={100}/></label>
          <label className="calendar-field"><span>Responsable</span><input value={chorePerson} onChange={(e) => setChorePerson(e.target.value)} placeholder="Prénom" maxLength={50}/></label>
          <label className="calendar-field"><span>Fréquence</span><select value={frequency} onChange={(e) => setFrequency(e.target.value)}><option>Chaque jour</option><option>Chaque semaine</option><option>Chaque mois</option><option>Ponctuelle</option></select></label>
          <button className="calendar-submit" type="submit" disabled={!choreTitle.trim()}><Plus size={16}/> Ajouter</button>
        </form>
        {chores.length ? <ul className="module-list">{chores.map((chore) => <li key={chore.id} className={chore.done ? "module-done" : ""}><button className="task-check" aria-label="Changer le statut" onClick={() => setChores((list) => list.map((x) => x.id === chore.id ? {...x, done: !x.done} : x))}><Check size={14}/></button><strong>{chore.title}</strong><span>{[chore.person, chore.frequency].filter(Boolean).join(" · ")}</span><button className="task-delete" aria-label="Supprimer la tâche" onClick={() => setChores((list) => list.filter((x) => x.id !== chore.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Aucune tâche ménagère ajoutée.</p>}
      </section>

      <section className="panel family-module" id="enfants">
        <div className="panel-title"><h2><Baby size={17}/> Routines des enfants</h2><span className="module-count">{routines.filter((r) => r.done).length}/{routines.length} terminées</span></div>
        <p className="local-hint">Créez des étapes pour le matin, après l'école ou le soir.</p>
        <form className="module-form routine-form" onSubmit={addRoutine}>
          <label className="calendar-field"><span>Enfant</span><input value={child} onChange={(e) => setChild(e.target.value)} placeholder="Prénom (facultatif)" maxLength={50}/></label>
          <label className="calendar-field"><span>Moment</span><select value={momentOfDay} onChange={(e) => setMomentOfDay(e.target.value)}><option>Matin</option><option>Après l'école</option><option>Soir</option></select></label>
          <label className="calendar-field"><span>Étape</span><input value={routineTitle} onChange={(e) => setRoutineTitle(e.target.value)} placeholder="Ex. Préparer le cartable" maxLength={100}/></label>
          <button className="calendar-submit" type="submit" disabled={!routineTitle.trim()}><Plus size={16}/> Ajouter</button>
        </form>
        {routines.length ? <ul className="module-list">{routines.map((routine) => <li key={routine.id} className={routine.done ? "module-done" : ""}><button className="task-check" aria-label="Changer le statut" onClick={() => setRoutines((list) => list.map((x) => x.id === routine.id ? {...x, done: !x.done} : x))}><Check size={14}/></button><strong>{routine.title}</strong><span>{routine.child} · {routine.moment}</span><button className="task-delete" aria-label="Supprimer l'étape" onClick={() => setRoutines((list) => list.filter((x) => x.id !== routine.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Aucune routine définie.</p>}
      </section>

      <section className="panel family-module" id="moments">
        <div className="panel-title"><h2><Heart size={17}/> Moments en famille</h2><span className="module-count">{moments.length} idées</span></div>
        <p className="local-hint">Gardez une trace des moments à partager : sortie, jeu, soirée ou temps calme.</p>
        <form className="module-form moment-form" onSubmit={addFamilyMoment}>
          <label className="calendar-field"><span>Idée ou moment</span><input value={familyMoment} onChange={(e) => setFamilyMoment(e.target.value)} placeholder="Ex. Soirée jeux de société" maxLength={100}/></label>
          <label className="calendar-field"><span>Date prévue (facultatif)</span><input type="date" value={momentDate} onChange={(e) => setMomentDate(e.target.value)}/></label>
          <button className="calendar-submit" type="submit" disabled={!familyMoment.trim()}><Plus size={16}/> Garder l'idée</button>
        </form>
        {moments.length ? <ul className="module-list">{moments.map((m) => <li key={m.id}><strong>{m.title}</strong><span>{m.date || "Quand vous voulez"}</span><button className="task-delete" aria-label="Supprimer l'idée" onClick={() => setMoments((list) => list.filter((x) => x.id !== m.id))}><Trash2 size={15}/></button></li>)}</ul> : <p className="module-empty">Ajoutez une idée pour votre prochain moment ensemble.</p>}
      </section>
    </div>
  );
}
