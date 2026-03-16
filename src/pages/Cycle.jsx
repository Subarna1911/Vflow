import React, { useState } from 'react';
import Container from '../components/Container';
import CycleSummaryCard from '../components/cycle/CycleSummaryCard';
import Calender from '../components/Calender';

export default function Cycle() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [cycleData, setCycleData] = useState(null);

  const handleSaveCycle = (data) => {
    setCycleData(data);
    setShowCalendar(true);
  };

  return (
    <div className="w-full">
      <Container>
        {showCalendar ? (
          <Calender 
            cycleData={cycleData} 
            onUpdateCycle={() => setShowCalendar(false)} 
          />
        ) : (
          <CycleSummaryCard onSave={handleSaveCycle} />
        )}
      </Container>
    </div>
  );
}
