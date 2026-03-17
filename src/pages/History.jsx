import { useMemo } from "react";
import { motion } from "motion/react";
import { BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { getSymptoms } from '../constant/data.js';

const COLORS = [
  "hsl(350, 60%, 62%)",
  "hsl(145, 25%, 72%)",
  "hsl(28, 70%, 72%)",
  "hsl(270, 40%, 75%)",
  "hsl(350, 60%, 80%)",
  "hsl(145, 25%, 55%)",
  "hsl(28, 70%, 60%)",
  "hsl(270, 40%, 60%)",
];

export default function History() {
  const symptoms = useMemo(() => getSymptoms(), []);

  const frequencyData = useMemo(() => {
    const counts = {};
    symptoms.forEach((entry) => {
      entry.symptoms.forEach((s) => {
        counts[s] = (counts[s] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([name, count]) => ({
        name: name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [symptoms]);

  const dailyData = useMemo(() => {
    return symptoms
      .slice(-14)
      .map((entry) => ({
        date: new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        symptoms: entry.symptoms.length,
      }));
  }, [symptoms]);

  if (symptoms.length === 0) {
    return (
      <div className="space-y-5 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-accent-sage">
            <BarChart3 size={20} className="text-secondary" />
          </div>
          <h2 className="font-heading text-xl font-semibold text-secondary-dark">Cycle History</h2>
        </div>
        <div className="bg-card-bg rounded-2xl p-8 shadow-md text-center">
          <p className="text-4xl mb-3">📊</p>
          <p className="font-heading text-lg font-semibold text-secondary-dark">No data yet</p>
          <p className="text-sm text-black/60 font-body mt-1">
            Start logging symptoms to see your patterns here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-lg mx-auto">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-accent-sage">
          <BarChart3 size={20} className="text-secondary" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-secondary-dark">Cycle History</h2>
          <p className="text-xs text-black/60 font-body">{symptoms.length} entries logged</p>
        </div>
      </div>

      {/* Daily symptom count */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card-bg rounded-2xl p-4 shadow-md"
      >
        <p className="text-sm font-body font-semibold text-secondary-dark mb-3">Daily Symptom Count (last 14 days)</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={dailyData}>
            <XAxis dataKey="date" tick={{ fontSize: 10, fontFamily: "Supreme, sans-serif" }} stroke="hsl(350, 10%, 45%)" />
            <YAxis allowDecimals={false} tick={{ fontSize: 10, fontFamily: "Supreme, sans-serif" }} stroke="hsl(350, 10%, 45%)" />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "none",
                boxShadow: "0 4px 20px -4px rgba(0,0,0,0.1)",
                fontFamily: "Supreme, sans-serif",
                fontSize: 12,
              }}
            />
            <Bar dataKey="symptoms" fill="hsl(350, 60%, 62%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Symptom frequency pie */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card-bg rounded-2xl p-4 shadow-md"
      >
        <p className="text-sm font-body font-semibold text-secondary-dark mb-3">Most Frequent Symptoms</p>
        <div className="flex items-center gap-4">
          <ResponsiveContainer width={140} height={140}>
            <PieChart>
              <Pie
                data={frequencyData.slice(0, 6)}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={60}
                dataKey="count"
                strokeWidth={2}
                stroke="hsl(0, 0%, 100%)"
              >
                {frequencyData.slice(0, 6).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-1.5">
            {frequencyData.slice(0, 6).map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <span className="text-xs font-body text-secondary-dark truncate">{item.name}</span>
                <span className="text-xs font-body text-black/60 ml-auto">{item.count}×</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
