import { CubeColor } from '@/data/types';

export const cubeColorToHex: Record<CubeColor, string> = {
  [CubeColor.WHITE]: '#ffffff',
  [CubeColor.RED]: '#dc2626',
  [CubeColor.BLUE]: '#2563eb',
  [CubeColor.ORANGE]: '#ea580c',
  [CubeColor.GREEN]: '#16a34a',
  [CubeColor.YELLOW]: '#eab308',
  [CubeColor.UNKNOWN]: '#444',
};

export function getColorHex(color: CubeColor): string {
  return cubeColorToHex[color];
}