import CubeSide from './CubeSide';
import { CubeColor } from '@/data/types';

interface CubeFaceProps {
  colors: CubeColor[][];
  transform: string;
}

export default function CubeFace({ colors, transform }: CubeFaceProps) {
  return (
    <div
      className="absolute w-18 h-18 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-black"
      style={{
        transform,
      }}
    >
      <CubeSide colors={colors} />
    </div>
  );
}
