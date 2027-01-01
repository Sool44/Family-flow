"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { CalendarDays, Clock3, MapPin, Plus, Trash2 } from "lucide-react";

type FamilyEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  category: string;
  place: string;
};

const STORAGE_KEY = "familyflow.local.events.v1";
const categories = ["Famille", "École", "Rendez-vous", "Activité", "Autre"];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(value + "T12:00:00"));
}

export default function LocalFamilyCalendar() {
  const [events, setEvents] = useState<FamilyEvent[]>([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState("Famille");
  const [place, setPlace] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setEvents(parsed as FamilyEvent[]);
      }
    } catch {
      // Ignore damaged local data and keep the calendar usable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch {
      // A storage quota issue must not crash the app.
    }
  }, [events, ready]);

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    [events],
  );

  function addEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle || !date) return;
    setEvents((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title: cleanTitle,
        date,
        time,
        category,
        place: place.trim(),
      },
    ]);
    setTitle("");
    setTime("");
    setPlace("");
  }

  return (
    <section className="panel family-calendar" aria-labelledby="family-calendar-title">
      <div className="panel-title">
        <h2 id="family-calendar-title">Agenda de la famille</h2>
        <span className="calendar-count">{events.length} {events.length > 1 ? "événements" : "événement"}</span>
      </div>
      <p className="local-hint">Les événements restent enregistrés sur cet appareil, même sans connexion.</p>
      <form className="calendar-form" onSubmit={addEvent}>
        <label className="calendar-field calendar-field-wide">
          <span>Événement</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Ex. Réunion à l'école" maxLength={100} required />
        </label>
        <label className="calendar-field">
          <span>Date</span>
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        </label>
        <label className="calendar-field">
          <span>Heure</span>
          <input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        </label>
        <label className="calendar-field">
          <span>Catégorie</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="calendar-field calendar-field-wide">
          <span>Lieu (facultatif)</span>
          <input value={place} onChange={(event) => setPlace(event.target.value)} placeholder="Adresse ou lieu" maxLength={120} />
        </label>
        <button className="calendar-submit" type="submit" disabled={!title.trim() || !date}>
          <Plus size={17} /> Ajouter à l'agenda
        </button>
      </form>

      {sortedEvents.length === 0 ? (
        <div className="calendar-empty">
          <CalendarDays size={23} />
          <p>Votre agenda est vide. Ajoutez le premier rendez-vous de la famille.</p>
        </div>
      ) : (
        <ul className="calendar-list">
          {sortedEvents.map((item) => (
            <li className="calendar-event" key={item.id}>
              <div className="calendar-date">
                <strong>{new Intl.DateTimeFormat("fr-FR", { day: "2-digit" }).format(new Date(item.date + "T12:00:00"))}</strong>
                <span>{new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(new Date(item.date + "T12:00:00"))}</span>
              </div>
              <div className="calendar-event-info">
                <strong>{item.title}</strong>
                <span className="calendar-meta"><CalendarDays size={13} /> {formatDate(item.date)}{item.time ? <><span> · </span><Clock3 size={13}/> {item.time}</> : null}</span>
                <span className="calendar-meta"><span className="calendar-category">{item.category}</span>{item.place ? <><MapPin size={13}/> {item.place}</> : null}</span>
              </div>
              <button className="task-delete" type="button" aria-label={"Supprimer " + item.title} onClick={() => setEvents((current) => current.filter((entry) => entry.id !== item.id))}>
                <Trash2 size={16}/>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
