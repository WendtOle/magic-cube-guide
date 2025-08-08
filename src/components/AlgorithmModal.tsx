'use client';

import { getMoveExplanation, CubeMove } from '@/data/cubeNotation';

interface AlgorithmModalProps {
  moves: CubeMove[];
  isOpen: boolean;
  onClose: () => void;
}

export default function AlgorithmModal({ moves, isOpen, onClose }: AlgorithmModalProps) {
  if (!isOpen) return null;

  const notationString = moves.join(' ');

  const getDetailedExplanation = () => {
    return moves.map((move, index) => (
      <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
        <span className="font-mono font-bold text-blue-600 w-8">{move}</span>
        <span className="text-sm text-gray-700 flex-1 ml-4">
          {getMoveExplanation(move)}
        </span>
      </div>
    ));
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl max-w-sm w-full">
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Algorithm Details</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-600 mb-2">Short notation:</p>
            <p className="font-mono text-lg text-blue-600 bg-gray-50 p-2 rounded">{notationString}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-gray-600 mb-2">Step by step:</p>
            {getDetailedExplanation()}
          </div>
          
          <div className="text-xs text-gray-500 mt-4 pt-3 border-t border-gray-200">
            &apos; means counter-clockwise rotation
          </div>
        </div>
      </div>
    </div>
  );
}