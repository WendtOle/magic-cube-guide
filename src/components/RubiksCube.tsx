'use client';

import { useState } from 'react';
import CubeFace from './cube/CubeFace';
import { cubefaces } from './cube/cubeConfig';
import { beginnerMethodAlgorithm } from '@/data/algorithms';

interface RubiksCubeProps {
  currentStep: number;
}

export default function RubiksCube({ currentStep }: RubiksCubeProps) {
  const [rotationX, setRotationX] = useState(-20);
  const [rotationY, setRotationY] = useState(20);
  
  const cubeState = beginnerMethodAlgorithm.steps[currentStep]?.cubeState;

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative w-48 h-48 mx-auto"
        style={{ perspective: '800px' }}
      >
        {/* Rotation controls */}
        <button
          onClick={() => setRotationY(rotationY - 90)}
          className="fixed top-4 left-[-40px] w-6 h-6 bg-gray-400 text-white rounded-full hover:bg-gray-500 transition-colors z-20 flex items-center justify-center opacity-60 hover:opacity-100"
          aria-label="Rotate left"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={() => setRotationY(rotationY + 90)}
          className="fixed top-4 right-[-40px] w-6 h-6 bg-gray-400 text-white rounded-full hover:bg-gray-500 transition-colors z-20 flex items-center justify-center opacity-60 hover:opacity-100"
          aria-label="Rotate right"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Vertical rotation controls */}
        <button
          onClick={() => setRotationX(rotationX - 90)}
          className="fixed bottom-4 left-4 w-6 h-6 bg-gray-400 text-white rounded-full hover:bg-gray-500 transition-colors z-20 flex items-center justify-center opacity-60 hover:opacity-100"
          aria-label="Rotate up"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        
        <button
          onClick={() => setRotationX(rotationX + 90)}
          className="fixed bottom-4 right-4 w-6 h-6 bg-gray-400 text-white rounded-full hover:bg-gray-500 transition-colors z-20 flex items-center justify-center opacity-60 hover:opacity-100"
          aria-label="Rotate down"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div
          className="w-full h-full relative transform-gpu transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
          }}
        >
          {cubeState && cubefaces.map((face) => (
            <CubeFace
              key={face.name}
              colors={cubeState[face.name]}
              transform={face.transform}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
