import Face from './Face';
import { CubeColor } from '@/data/types';

interface CubeSideProps {
  colors: CubeColor[][];
  className?: string;
}

export default function CubeSide({ colors, className = '' }: CubeSideProps) {
  return (
    <div className={`grid grid-cols-3 gap-0.5 ${className}`}>
      {colors.flat().map((color, i) => (
        <Face key={i} color={color} />
      ))}
    </div>
  );
}
