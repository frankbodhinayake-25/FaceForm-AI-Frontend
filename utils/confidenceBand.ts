/**
 * Maps a confidence score (0-1) to a band label and color token.
 */

export type ConfidenceBand = 'high' | 'moderate' | 'low';

export interface ConfidenceBandResult {
  band: ConfidenceBand;
  color: string;
}

// These match the tokens in constants/theme.ts
const COLORS = {
  high: '#4E8B67',    // success
  moderate: '#C98A2C', // warning
  low: '#B85450',      // danger
};

export function getConfidenceBand(confidence: number): ConfidenceBandResult {
  if (confidence >= 0.7) {
    return { band: 'high', color: COLORS.high };
  }
  
  if (confidence >= 0.45) {
    return { band: 'moderate', color: COLORS.moderate };
  }
  
  return { band: 'low', color: COLORS.low };
}
