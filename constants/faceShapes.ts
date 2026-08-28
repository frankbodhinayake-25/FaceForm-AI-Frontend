/**
 * The 5 face-shape classes from the trained model.
 * Uses Oblong (NOT Diamond) — see Section 0 of FRONTEND_MASTER_PLAN.md.
 */

export type FaceShape = 'Heart' | 'Oblong' | 'Oval' | 'Round' | 'Square';

export const FACE_SHAPES: readonly FaceShape[] = [
  'Heart',
  'Oblong',
  'Oval',
  'Round',
  'Square',
] as const;

export interface FaceShapeInfo {
  label: FaceShape;
  description: string;
  color: string;
}

/**
 * Per-shape visual identity — used consistently across result cards,
 * history, and probability bars.
 */
export const faceShapeMap: Record<FaceShape, FaceShapeInfo> = {
  Heart: {
    label: 'Heart',
    description: 'Wider forehead tapering to a narrow chin',
    color: '#C75D6A',
  },
  Oblong: {
    label: 'Oblong',
    description: 'Longer than wide with balanced proportions',
    color: '#7B8EB5',
  },
  Oval: {
    label: 'Oval',
    description: 'Balanced and slightly rounded with gentle curves',
    color: '#6EA87D',
  },
  Round: {
    label: 'Round',
    description: 'Equal width and length with soft, curved edges',
    color: '#C9944A',
  },
  Square: {
    label: 'Square',
    description: 'Strong jawline with balanced width and length',
    color: '#8A7B6B',
  },
};
