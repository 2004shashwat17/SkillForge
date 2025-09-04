import React from 'react';
import AITraining from './AITraining';
import CybersecurityTraining from './CybersecurityTraining';

const TrainingSection: React.FC = () => {
  return (
    <div className="relative bg-slate-800">
      <AITraining />
      <CybersecurityTraining />
    </div>
  );
};

export default TrainingSection;