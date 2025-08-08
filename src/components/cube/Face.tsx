import { CubeColor } from '@/data/types';
import { getColorHex } from './utils';

interface FaceProps {
  color: CubeColor;
  className?: string;
}

export default function Face({ color, className = '' }: FaceProps) {
  return (
    <div
      className={`w-5 h-5 border border-gray-800 ${className}`}
      style={{ backgroundColor: getColorHex(color) }}
    />
  );
}
