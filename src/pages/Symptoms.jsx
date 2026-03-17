import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Activity, Check } from "lucide-react";
import { getSymptoms, saveSymptomEntry,SYMPTOMS} from "../constant/data.js";
import { toast } from "sonner";

export default function SymptomTracker() {
  const today = new Date().toISOString().slice(0, 10);
  const existing = getSymptoms().find((s) => s.date === today);

  const [selected, setSelected] = useState(existing?.symptoms || []);
  const [severity, setSeverity] = useState(existing?.severity || {});

  function toggle(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  function handleSave() {
    const entry= { date: today, symptoms: selected, severity };
    saveSymptomEntry(entry);
    toast.success("Symptoms logged for today!");
  }

  return (
    <div className="space-y-5 max-w-lg mx-auto">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-accent-lilac">
          <Activity size={20} className="text-secondary" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-secondary-dark">Daily Symptoms</h2>
          <p className="text-xs text-black/60 font-body">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <AnimatePresence>
          {SYMPTOMS.map((symptom) => {
            const isSelected = selected.includes(symptom.id);
            return (
              <motion.button
                key={symptom.id}
                layout
                whileTap={{ scale: 0.95 }}
                onClick={() => toggle(symptom.id)}
                className={`relative rounded-xl p-3 text-center transition-colors border ${
                  isSelected
                    ? "bg-accent-lightpink border-primary"
                    : "bg-card-bg border-gray-200 hover:border-primary/30"
                }`}
              >
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center"
                  >
                    <Check size={10} className="text-white" />
                  </motion.div>
                )}
                <span className="text-xl">{symptom.emoji}</span>
                <p className="text-[10px] font-body font-medium text-black mt-1">{symptom.label}</p>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Severity sliders for selected */}
      {selected.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-card-bg rounded-2xl p-4 shadow-md space-y-3"
        >
          <p className="text-sm font-body font-semibold text-secondary-dark">Rate severity (1-5)</p>
          {selected.map((id) => {
            const symptom = SYMPTOMS.find((s) => s.id === id);
            const val = severity[id] || 3;
            return (
              <div key={id} className="flex items-center gap-3">
                <span className="text-sm">{symptom.emoji}</span>
                <span className="text-xs font-body text-black/60 w-20 truncate">{symptom.label}</span>
                <div className="flex gap-1 flex-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setSeverity({ ...severity, [id]: n })}
                      className={`flex-1 h-7 rounded-lg text-xs font-body font-semibold transition-colors ${
                        val >= n
                          ? "bg-primary text-white"
                          : "bg-btn text-black/60"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}

      <button
        onClick={handleSave}
        className="w-full bg-primary py-3 rounded-xl border-0 text-white font-body font-semibold hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={selected.length === 0}
      >
        Log Today's Symptoms
      </button>
    </div>
  );
}
