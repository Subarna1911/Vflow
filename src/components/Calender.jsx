import React, { useState } from "react";
import Container from "../components/Container";
import CycleTracker from "../components/cycle/CycleTracker";
import CycleSignCard from "../components/cycle/CycleSignCard";

import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import "./CalenderStyles.css"; // We will create this for custom day colors

export default function Calendar({ cycleData, onUpdateCycle }) {
  const [selected, setSelected] = useState();

  let nextPeriodDate = null;
  let ovulationDate = null;
  let fertileStart = null;
  let fertileEnd = null;

  if (cycleData && cycleData.periodDate) {
    const lastPeriod = new Date(cycleData.periodDate);
    const cycleLength = cycleData.cycleLength || 28;

    nextPeriodDate = new Date(lastPeriod);
    nextPeriodDate.setDate(lastPeriod.getDate() + cycleLength);

    ovulationDate = new Date(nextPeriodDate);
    ovulationDate.setDate(nextPeriodDate.getDate() - 14);

    fertileStart = new Date(ovulationDate);
    fertileStart.setDate(ovulationDate.getDate() - 5);

    fertileEnd = new Date(ovulationDate);
    fertileEnd.setDate(ovulationDate.getDate() + 1);
  }

  // Calculate days until next period for Tracker
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let daysUntilPeriod = null;
  if (nextPeriodDate) {
    const diffTime = nextPeriodDate - today;
    daysUntilPeriod = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Set up Calendar DayPicker Modifiers
  const modifiers = {};
  const modifiersClassNames = {};

  if (cycleData && cycleData.periodDate) {
    const periodStart = new Date(cycleData.periodDate);
    const periodEnd = new Date(periodStart);
    periodEnd.setDate(periodStart.getDate() + (cycleData.periodDuration - 1));

    modifiers.predictedPeriod = { from: periodStart, to: periodEnd };
    modifiers.fertile = { from: fertileStart, to: fertileEnd };
    modifiers.ovulation = [ovulationDate];
    modifiers.nextPredictedPeriod = [nextPeriodDate];

    modifiersClassNames.predictedPeriod = "calendar-predicted-period";
    modifiersClassNames.fertile = "calendar-fertile-window";
    modifiersClassNames.ovulation = "calendar-ovulation";
    modifiersClassNames.nextPredictedPeriod = "calendar-next-period";
  }

  const formatDate = (date) => {
    return date ? date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "--";
  };

  return (
    <div className="py-16 md:py-24">
      <Container>
<div className="flex flex-col items-center justify-center space-y-4">
        <CycleTracker daysUntilPeriod={daysUntilPeriod} cycleData={cycleData} />

        <div className="flex justify-center items-center gap-4 my-8 flex-wrap">
          
          <CycleSignCard className="bg-accent-info flex flex-col items-center justify-center p-4">
            <h2 className="text-lg font-semibold">Next Period</h2>
            <p className="text-xl font-bold mt-2">{formatDate(nextPeriodDate)}</p>
          </CycleSignCard>

          <CycleSignCard className="bg-accent-lightpink flex flex-col items-center justify-center p-4">
            <h2 className="text-lg font-semibold">Ovulation</h2>
            <p className="text-xl font-bold mt-2">{formatDate(ovulationDate)}</p>
          </CycleSignCard>

          <CycleSignCard className="bg-accent-sage flex flex-col items-center justify-center p-4">
            <h2 className="text-lg font-semibold">Fertile Window</h2>
            <p className="text-xl font-bold mt-2">
              {fertileStart && fertileEnd 
                ? `${formatDate(fertileStart)} - ${formatDate(fertileEnd)}`
                : "--"}
            </p>
          </CycleSignCard>

        </div>

        <div className="flex flex-col space-y-4 justify-center items-center">
          <DayPicker
            animate
            mode="single"
            selected={selected}
            onSelect={setSelected}
            modifiers={modifiers}
            modifiersClassNames={modifiersClassNames}
            footer={
              selected
                ? `Selected: ${selected.toLocaleDateString()}`
                : "Pick a day."
            }
          />
             <button onClick={onUpdateCycle} className="bg-accent-info px-8 py-4 text-sm rounded-lg mt-4">update cycle</button>
        </div>

     
       </div>
      </Container>
     

    </div>
  );
}