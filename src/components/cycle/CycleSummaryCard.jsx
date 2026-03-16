import React from "react";
import CycleTracker from "./CycleTracker";
import Container from "../Container";

export default function CycleSummaryCard({ onSave }) {

  const handleUserData = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      periodDate: formData.get("periodDate"),
      cycleLength: parseInt(formData.get("cycleLength") || 28),
      periodDuration: parseInt(formData.get("periodDuration") || 5),
    };
    if (onSave) onSave(data);
  };

  return (
    <Container>
      <div className="space-y-6 py-16 md:py-24">
        
        <CycleTracker cycleData={null} />

        <div className="w-full px-8 py-6 bg-accent-pink rounded-2xl flex flex-col justify-center items-center">

          <form
            onSubmit={handleUserData}
            className="w-full flex flex-col items-center space-y-4"
          >

            <label htmlFor="periodDate">Last Period Date</label>
            <input
              id="periodDate"
              name="periodDate"
              type="date"
              className="cursor-pointer outline-none border-accent-black  md:w-xl w-full px-4 py-3 border-2 rounded-2xl"
            />

            <label htmlFor="cycleLength">Average Cycle Length (days)</label>
            <input
              id="cycleLength"
              name="cycleLength"
              type="number"
              placeholder="e.g. 28"
              className="outline-none border-accent-black  md:w-xl w-full px-4 py-3 border-2 rounded-2xl"
            />

            <label htmlFor="periodDuration">Period Duration (days)</label>
            <input
              id="periodDuration"
              name="periodDuration"
              type="number"
              placeholder="e.g. 5"
              className="outline-none border-accent-black w-full md:w-xl px-4 py-3 border-2 rounded-2xl"
            />

            <button
              type="submit"
              className="w-full mt-6 max-w-60 text-sm px-8 py-4 bg-secondary-dark text-white outline-none cursor-pointer rounded-lg"
            >
              Save Cycle Info
            </button>

          </form>
        </div>

        <p className="text-center mt-3">
          Predictions are estimates only. V-Flow is an insight tool, not a medical device.
        </p>

      </div>
    </Container>
  );
}