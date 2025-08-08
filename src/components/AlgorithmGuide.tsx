'use client';

import React from 'react';
import { beginnerMethodAlgorithm } from '@/data/algorithms';
import AlgorithmDisplay from './AlgorithmDisplay';

interface AlgorithmGuideProps {
  currentStep: number;
  onStepChange: (step: number) => void;
}

export default function AlgorithmGuide({
  currentStep,
  onStepChange,
}: AlgorithmGuideProps) {
  const algorithm = beginnerMethodAlgorithm;
  const step = algorithm.steps[currentStep];
  const totalSteps = algorithm.steps.length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 mb-2">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-base font-semibold text-gray-800">
            {algorithm.name}
          </h2>
          <span className="text-xs text-gray-500">
            Step {currentStep + 1} of {totalSteps}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Current step content */}
      <div className="flex-1 flex flex-col min-h-0 mb-3">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{step.title}</h3>
        <p className="text-sm text-gray-700 mb-2 leading-tight">{step.description}</p>

        <div className="mb-2">
          <AlgorithmDisplay moves={step.moves} />
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-2 rounded flex-shrink-0">
          <p className="text-xs text-blue-800">
            <span className="font-semibold">💡 Tip:</span> {step.tip}
          </p>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex-shrink-0 flex justify-between">
        <button
          onClick={() => onStepChange(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="px-3 py-1.5 text-sm bg-gray-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
        >
          Previous
        </button>

        <button
          onClick={() =>
            onStepChange(Math.min(totalSteps - 1, currentStep + 1))
          }
          disabled={currentStep === totalSteps - 1}
          className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
