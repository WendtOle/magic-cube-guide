export enum CubeMove {
  F = 'F',
  F_PRIME = "F'",
  R = 'R',
  R_PRIME = "R'",
  U = 'U',
  U_PRIME = "U'",
  L = 'L',
  L_PRIME = "L'",
  B = 'B',
  B_PRIME = "B'",
  D = 'D',
  D_PRIME = "D'"
}

export const moveExplanations: Record<CubeMove, string> = {
  [CubeMove.F]: 'Front face clockwise 90°',
  [CubeMove.F_PRIME]: 'Front face counter-clockwise 90°',
  [CubeMove.R]: 'Right face clockwise 90°',
  [CubeMove.R_PRIME]: 'Right face counter-clockwise 90°',
  [CubeMove.U]: 'Upper face clockwise 90°',
  [CubeMove.U_PRIME]: 'Upper face counter-clockwise 90°',
  [CubeMove.L]: 'Left face clockwise 90°',
  [CubeMove.L_PRIME]: 'Left face counter-clockwise 90°',
  [CubeMove.B]: 'Back face clockwise 90°',
  [CubeMove.B_PRIME]: 'Back face counter-clockwise 90°',
  [CubeMove.D]: 'Down face clockwise 90°',
  [CubeMove.D_PRIME]: 'Down face counter-clockwise 90°'
};

export function getMoveExplanation(moveString: string): string {
  const move = moveString as CubeMove;
  return moveExplanations[move] || 'Unknown move';
}