// navcards
export const cards = [
  { id: 1, label: "Cycle", to: "/cycle", tall: true },
  { id: 2, label: "Symptoms", to: "/symptoms" },
  { id: 3, label: "Notes", to: "/notes" },
  { id: 4, label: "Tips", to: "/tips", tall: true },
  { id: 5, label: "Blog", to: "/blog" },
  { id: 6, label: "history", to: "/history" },
];

// Tips data

export const tipsData = [
  {
    id: 1,
    logo: "flame",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 2,
    logo: "yoga",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 3,
    logo: "pelvic teilts",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 4,
    logo: "hydration",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 5,
    logo: "hydrate",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 6,
    logo: "flame",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 7,
    logo: "flame",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },

  {
    id: 8,
    logo: "flame",
    title: "Anti-Inflammatory Foods",
    desc: "Turmeric, ginger tea, and omega-3 rich fish reduce inflammation.",
  },
];


// Moods Data

 export const Moods = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😔", label: "Sad" },
  { emoji: "😤", label: "Frustrated" },
  { emoji: "😴", label: "Tired" },
  { emoji: "🥰", label: "Loved" },
  { emoji: "😰", label: "Anxious" },
];

// keys
const KEYS = {
  cycle: 'vflow_cycle',
  symptoms: 'vflow_symptoms',
  notes: 'vflow_notes',
};

// get notes
export function getNotes() {
  try {
    const data = localStorage.getItem(KEYS.notes);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading notes:", error);
    return [];
  }
}

// save note (add or update)
export function saveNote(entry) {
  try {
    const all = getNotes();

    const idx = all.findIndex(e => e.id === entry.id);

    if (idx >= 0) {
      all[idx] = entry; // update existing
    } else {
      all.unshift(entry); // add new (latest on top)
    }

    localStorage.setItem(KEYS.notes, JSON.stringify(all));
  } catch (error) {
    console.error("Error saving note:", error);
  }
}

// delete note
export function deleteNote(id) {
  try {
    const updated = getNotes().filter(e => e.id !== id);
    localStorage.setItem(KEYS.notes, JSON.stringify(updated));
  } catch (error) {
    console.error("Error deleting note:", error);
  }
}


// symptoms data

 export const SYMPTOMS = [
  { id: "cramps", label: "Cramps", emoji: "🤕" },
  { id: "acne", label: "Acne", emoji: "😣" },
  { id: "mood_swings", label: "Mood Swings", emoji: "🎭" },
  { id: "bloating", label: "Bloating", emoji: "🫧" },
  { id: "fatigue", label: "Fatigue", emoji: "😴" },
  { id: "hair_fall", label: "Hair Fall", emoji: "💇" },
  { id: "irregular_bleeding", label: "Irregular Bleeding", emoji: "🩸" },
  { id: "headache", label: "Headache", emoji: "🤯" },
  { id: "back_pain", label: "Back Pain", emoji: "🔙" },
  { id: "cravings", label: "Cravings", emoji: "🍫" },
  { id: "insomnia", label: "Insomnia", emoji: "🌙" },
  { id: "anxiety", label: "Anxiety", emoji: "😰" },
];

export function getSymptoms(){
  const data = localStorage.getItem(KEYS.symptoms);
  return data ? JSON.parse(data) : [];
}

export function saveSymptomEntry(entry) {
  const all = getSymptoms();
  const idx = all.findIndex(e => e.date === entry.date);
  if (idx >= 0) all[idx] = entry;
  else all.push(entry);
  localStorage.setItem(KEYS.symptoms, JSON.stringify(all));
}

