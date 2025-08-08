export enum CubeColor {
  WHITE = 'W',
  RED = 'R',
  BLUE = 'B',
  ORANGE = 'O',
  GREEN = 'G',
  YELLOW = 'Y',
  UNKNOWN = 'X'
}

export interface CubeState {
  front: CubeColor[][];
  right: CubeColor[][];
  back: CubeColor[][];
  left: CubeColor[][];
  top: CubeColor[][];
  bottom: CubeColor[][];
}

import { CubeMove } from './cubeNotation';

export interface AlgorithmStep {
  title: string;
  description: string;
  moves: CubeMove[];
  tip: string;
  cubeState: CubeState;
}

export interface Algorithm {
  name: string;
  steps: AlgorithmStep[];
}