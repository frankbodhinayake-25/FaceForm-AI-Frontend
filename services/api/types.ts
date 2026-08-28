import { z } from 'zod';

export interface RecommendationBlock {
  hairstyle: string | null;
  eyewear: string | null;
  beard_style: string | null;
  notes: string | null;
}

export interface AnalyzeResponse {
  face_shape: 'Heart' | 'Oblong' | 'Oval' | 'Round' | 'Square';
  confidence: number;
  low_confidence: boolean;
  probabilities: Record<string, number>;
  recommendations: RecommendationBlock;
  faces_detected: number;
  model_name: string;
  image_filename?: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  classes: string[];
  base_architecture: string;
}

export interface ModelInfoResponse {
  model_type: string;
  base_architecture: string;
  img_size: [number, number];
  preprocessing: string;
  classes: string[];
  source_dataset: string;
  note_on_labels: string;
}

const capitalize = (str: string) => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

const normalizeFaceShape = (val: unknown) => {
  if (typeof val === 'string') {
    return capitalize(val);
  }
  return val;
};

const normalizeProbabilities = (val: unknown) => {
  if (val && typeof val === 'object') {
    const raw = val as Record<string, number>;
    const normalized: Record<string, number> = {};
    for (const [key, value] of Object.entries(raw)) {
      normalized[capitalize(key)] = value;
    }
    return normalized;
  }
  return val;
};

// Zod schemas for runtime validation
export const RecommendationBlockSchema = z.object({
  hairstyle: z.string().nullable(),
  eyewear: z.string().nullable(),
  beard_style: z.string().nullable(),
  notes: z.string().nullable(),
});

export const AnalyzeResponseSchema = z.object({
  face_shape: z.preprocess(normalizeFaceShape, z.enum(['Heart', 'Oblong', 'Oval', 'Round', 'Square'])),
  confidence: z.number(),
  low_confidence: z.boolean(),
  probabilities: z.preprocess(normalizeProbabilities, z.record(z.string(), z.number())),
  recommendations: RecommendationBlockSchema,
  faces_detected: z.number(),
  model_name: z.string(),
  image_filename: z.string().optional(),
});

export const HealthResponseSchema = z.object({
  status: z.string(),
  model_loaded: z.boolean(),
  classes: z.array(z.string()),
  base_architecture: z.string(),
});

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  created_at: z.string(),
});

export const TokenResponseSchema = z.object({
  access_token: z.string(),
  refresh_token: z.string(),
  token_type: z.string(),
  user: UserSchema,
});

export const RefreshTokenResponseSchema = z.object({
  access_token: z.string(),
  refresh_token: z.string(),
  token_type: z.string(),
});

export const LogoutResponseSchema = z.object({
  detail: z.string(),
});

export type User = z.infer<typeof UserSchema>;
export type TokenResponse = z.infer<typeof TokenResponseSchema>;
export type RefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>;
export type LogoutResponse = z.infer<typeof LogoutResponseSchema>;

export const AnalysisHistoryItemSchema = z.object({
  id: z.string(),
  face_shape: z.preprocess(normalizeFaceShape, z.string()),
  confidence: z.number(),
  low_confidence: z.boolean(),
  probabilities: z.preprocess(normalizeProbabilities, z.record(z.string(), z.number())),
  recommendations: RecommendationBlockSchema,
  faces_detected: z.number(),
  model_name: z.string(),
  image_filename: z.string().nullable().optional(),
  created_at: z.string(),
});

export const AnalysisHistoryResponseSchema = z.object({
  total: z.number(),
  limit: z.number(),
  skip: z.number(),
  results: z.array(AnalysisHistoryItemSchema),
});

export type AnalysisHistoryItem = z.infer<typeof AnalysisHistoryItemSchema>;
export type AnalysisHistoryResponse = z.infer<typeof AnalysisHistoryResponseSchema>;


