import React from 'react';

export default function CycleTracker({ daysUntilPeriod, cycleData }) {
  // If no cycle data was provided or it's yet to be logged
  if (!cycleData) {
    return (
      <div className="bg-accent-warning rounded-xl px-8 py-8 w-full max-w-md mx-auto flex flex-col justify-center items-center shadow-md">
        <h1 className="text-xl font-semibold mb-2 text-center text-primary-dark">Track Your Cycle</h1>
        <p className="text-center text-secondary-dark">Enter your details below to get started.</p>
      </div>
    );
  }

  // Formatting message based on proximity to period
  let message = "";
  if (daysUntilPeriod > 1) {
    message = `in ${daysUntilPeriod} Days`;
  } else if (daysUntilPeriod === 1) {
    message = "Tomorrow";
  } else if (daysUntilPeriod === 0) {
    message = "Today";
  } else {
    // If it's negative, it means next period date has passed (they are Late)
    message = `${Math.abs(daysUntilPeriod)} Days Late`;
  }

  return (
    <div className="bg-accent-warning rounded-xl px-8 py-8 w-full max-w-md mx-auto flex flex-col justify-center items-center shadow-md relative overflow-hidden">
      {/* Small decorative circle */}
      <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-white opacity-20 rounded-full blur-xl"></div>
      
      <p className="text-sm uppercase tracking-wide font-semibold text-secondary-dark mb-1">Period starts</p>
      <h1 className="text-4xl md:text-5xl font-extrabold text-primary-dark my-2">
        {daysUntilPeriod !== null ? message : "--"}
      </h1>
      <p className="text-sm mt-3 text-secondary-dark bg-white/40 px-3 py-1 rounded-full">
        Cycle Day {cycleData.cycleLength ? cycleData.cycleLength - (daysUntilPeriod > 0 ? daysUntilPeriod : 0) : "--"}
      </p>
    </div>
  );
}
