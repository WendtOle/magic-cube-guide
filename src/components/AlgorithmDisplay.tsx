'use client';

import { useState } from 'react';
import AlgorithmModal from './AlgorithmModal';
import { CubeMove } from '@/data/cubeNotation';

interface AlgorithmDisplayProps {
  moves: CubeMove[];
}

export default function AlgorithmDisplay({ moves }: AlgorithmDisplayProps) {
  const [showModal, setShowModal] = useState(false);

  if (moves.length === 0) {
    return null;
  }

  const notationString = moves.join(' ');

  return (
    <>
      <div className="bg-white p-2 rounded border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-600">Algorithm:</p>
          {moves.length > 0 && (
            <button
              onClick={() => setShowModal(true)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Show detailed notation"
            >
              <svg 
                className="w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
            </button>
          )}
        </div>
        <p className="font-mono text-sm text-blue-600 mt-0.5">{notationString}</p>
      </div>

      <AlgorithmModal 
        moves={moves}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}