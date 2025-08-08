'use client';

import { useState } from 'react';
import RubiksCube from '@/components/RubiksCube';
import AlgorithmGuide from '@/components/AlgorithmGuide';

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="h-screen p-4 flex flex-col">
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        {/* 3D Rubik's Cube */}
        <div className="flex-shrink-0 mb-4">
          <RubiksCube currentStep={currentStep} />
        </div>

        {/* Algorithm Guide */}
        <div className="flex-1 flex flex-col min-h-0">
          <AlgorithmGuide
            currentStep={currentStep}
            onStepChange={setCurrentStep}
          />
        </div>
      </div>
    </div>
  );
}
