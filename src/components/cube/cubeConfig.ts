import { CubeState } from '@/data/types';

export interface FaceConfig {
  name: keyof CubeState;
  transform: string;
}

export const cubefaces: FaceConfig[] = [
  {
    name: 'front',
    transform: 'translateZ(36px)',
  },
  {
    name: 'right',
    transform: 'rotateY(90deg) translateZ(36px)',
  },
  {
    name: 'back',
    transform: 'rotateY(180deg) translateZ(36px)',
  },
  {
    name: 'left',
    transform: 'rotateY(-90deg) translateZ(36px)',
  },
  {
    name: 'top',
    transform: 'rotateX(90deg) translateZ(36px)',
  },
  {
    name: 'bottom',
    transform: 'rotateX(-90deg) translateZ(36px)',
  },
];
