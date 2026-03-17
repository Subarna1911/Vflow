import React from "react";
import Container from "../components/Container";
import { useState } from "react";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Moods } from "../constant/data.js";
import { toast } from "sonner";
import { getNotes, deleteNote, saveNote } from '../constant/data.js';
export default function Notes() {

  const [notes, setNotes] = useState(() => getNotes().sort((a, b) => b.date.localeCompare(a.date)))
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({
    mood: "",
    food: "",
    stress: 3,
    journal: "",
  });

  // function to save notes
  function handleSave() {
    const entry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ...form,
    };

    saveNote(entry);
    setNotes([entry, ...notes]);
    setForm({ mood: "", food: "", stress: 3, journal: "" });
    setIsAdding(false);
    toast.success("Note saved!");
  }

  // functionn to delete notes
  function handleDelete(id) {
    deleteNote(id);
    setNotes(notes.filter((n) => n.id !== id));
    toast("Note deleted");
  }

  return (
    <div className="py-10 md:py-24 max-w-lg mx-auto">
      <Container>
        <div className="flex items-center justify-between ">
          <div className="flex justify-between items-center gap-5">
            <div className="p-2 rounded-xl bg-accent-lilac">
              <BookOpen size={20} className="text-secondary-dark" />
            </div>
            <h2 className="text-xl font-semibold">Journal</h2>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="bg-accent-peach border-0 rounded-xl px-8 py-4 flex items-center gap-2 cursor-pointer font-semibold"
          >
            <Plus size={16} />
            New
          </button>
        </div>

        {/* main content */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-accent-lightpink shadow-card rounded-2xl space-y-4 overflow-hidden p-5"
            >
              {/* Mood */}
              <div>
                <label className="text-sm font-heading">
                  How are you feeling?
                </label>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {Moods.map((m) => (
                    <button
                      key={m.label}
                      onClick={() => setForm({ ...form, mood: m.label })}
                      className={`flex flex-col items-center gap-0.5 p-2 rounded-xl border transition-colors ${form.mood === m.label
                        ? "bg-coral-light border-primary"
                        : "bg-muted/50 border-border"
                        }`}
                    >
                      <span className="text-lg">{m.emoji}</span>
                      <span className="text-[9px] font-body text-muted-foreground">
                        {m.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Food */}
              <div>
                <label className="text-sm font-body">
                  What did you eat today?
                </label>
                <input
                  value={form.food}
                  onChange={(e) => setForm({ ...form, food: e.target.value })}
                  placeholder="e.g., oatmeal, salad, chicken..."
                  className="mt-2 w-full px-4 py-3 border-2 border-accent-black rounded-2xl outline-none text-sm"
                />
              </div>

              {/* stress level */}

              <div>
                <label className="text-sm font-body">Stress Level</label>
                <div className="flex gap-1.5 mt-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setForm({ ...form, stress: n })}
                      className={`flex-1 h-8 rounded-lg text-xs font-body font-semibold transition-colors ${form.stress >= n
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                        }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-muted-foreground font-body mt-1">
                  1 = very calm · 5 = very stressed
                </p>
              </div>

              {/* journal */}

              <div>
                <label className="text-sm font-body">Journal Entry</label>
                <textarea
                  value={form.journal}
                  onChange={(e) =>
                    setForm({ ...form, journal: e.target.value })
                  }
                  placeholder="Write anything on your mind..."
                  className="mt-2 min-h-24 w-full px-4 py-3 border-2 border-accent-black rounded-2xl outline-none text-sm resize-none"
                />
              </div>

              <button
                onClick={handleSave}
                className="w-full mt-4 py-4 rounded-xl bg-secondary-dark border-0 text-white font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!form.mood && !form.journal}
              >
                Save Entry
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notes list */}

        <div className="space-y-3">
          {notes.length === 0 && !isAdding && (
            <div className="bg-accent-info rounded-2xl p-8 shadow-card text-center">
              <p className="text-4xl mb-3">📝</p>
              <p className="font-display text-lg font-semibold text-foreground">
                No notes yet
              </p>
              <p className="text-sm text-muted-foreground font-body mt-1">
                Start journaling to track your mood, food, and stress.
              </p>
            </div>
          )}

          {notes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-accent-info rounded-xl p-4 shadow-card"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {Moods.find((m) => m.label === note.mood)?.emoji || "📝"}
                  </span>
                  <div>
                    <p className="text-xs font-body font-semibold text-accent-lightpink">
                      {note.mood || "Entry"}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-body">
                      {new Date(note.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="text-accent-lightpink hover:text-destructive transition-colors p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              {note.food && (
                <p className="text-xs font-body text-muted-foreground mt-2">
                  🍽️ {note.food}
                </p>
              )}
              {note.journal && (
                <p className="text-xs font-body text-accent-lightpink  mt-2 leading-relaxed">
                  {note.journal}
                </p>
              )}
              <div className="flex gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-1.5 rounded-full ${i < note.stress ? "bg-primary" : "bg-secondary-dark"
                      }`}
                  />
                ))}
                <span className="text-[9px] text-muted-foreground font-body ml-1">
                  stress
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
