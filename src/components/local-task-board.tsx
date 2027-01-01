"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, Plus, Trash2, Wifi, WifiOff } from "lucide-react";

type Task = { id: string; title: string; done: boolean };
const STORAGE_KEY = "familyflow.local.tasks.v1";

export default function LocalTaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setTasks(parsed as Task[]);
      }
    } catch {
      // Keep the app usable if local storage is unavailable or corrupted.
    }
    setOnline(navigator.onLine);
    setReady(true);
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Storage errors should not crash the screen.
    }
  }, [tasks, ready]);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: crypto.randomUUID(), title, done: false }]);
    setDraft("");
  }

  return (
    <section className="panel local-tasks" aria-labelledby="local-tasks-title">
      <div className="panel-title">
        <h2 id="local-tasks-title">Petites tâches familiales</h2>
        <span className={online ? "connection-state" : "connection-state offline"}>
          {online ? <Wifi size={14}/> : <WifiOff size={14}/>}
          {online ? "Données sur cet appareil" : "Hors ligne · données locales"}
        </span>
      </div>
      <p className="local-hint">Cette liste est enregistrée sur ce téléphone. Elle reste disponible sans Internet.</p>
      <form className="task-form" onSubmit={addTask}>
        <input aria-label="Nouvelle tâche" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ajouter une tâche…" maxLength={120}/>
        <button type="submit" aria-label="Ajouter la tâche" disabled={!draft.trim()}><Plus size={18}/></button>
      </form>
      {tasks.length === 0 ? (
        <p className="task-empty">Aucune tâche pour le moment. Ajoutez votre première tâche.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? "task-item done" : "task-item"}>
              <button className="task-check" type="button" aria-label={task.done ? "Marquer comme à faire" : "Terminer la tâche"} onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}><Check size={15}/></button>
              <span>{task.title}</span>
              <button className="task-delete" type="button" aria-label="Supprimer la tâche" onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))}><Trash2 size={15}/></button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
