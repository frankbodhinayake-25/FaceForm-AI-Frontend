import { getDb, IMAGES_DIR } from './db';
import * as FileSystem from 'expo-file-system';
import { AnalyzeResponse } from '../api/types';
import * as Crypto from 'expo-crypto'; // UUID fallback if needed
import { Platform } from 'react-native';

export interface SavedAnalysis {
  id: string;
  created_at: string;
  image_uri: string;
  face_shape: string;
  confidence: number;
  low_confidence: boolean;
  response_json: AnalyzeResponse;
}

export const historyRepository = {
  async saveAnalysis(sourceImageUri: string, response: AnalyzeResponse): Promise<string> {
    const db = await getDb();
    
    // Generate UUID
    const id = Crypto.randomUUID();
    const createdAt = new Date().toISOString();
    
    let storedImageUri = '';

    if (Platform.OS === 'web') {
      try {
        const response = await fetch(sourceImageUri);
        const blob = await response.blob();
        
        storedImageUri = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      } catch (e) {
        console.error('Web base64 conversion failed:', e);
        storedImageUri = sourceImageUri; // Fallback
      }
    } else {
      const extension = sourceImageUri.split('.').pop() || 'jpg';
      const permanentImageUri = `${IMAGES_DIR}${id}.${extension}`;
      try {
        await FileSystem.copyAsync({
          from: sourceImageUri,
          to: permanentImageUri
        });
        storedImageUri = permanentImageUri;
      } catch (e) {
        console.error('Native copy failed, using source:', e);
        storedImageUri = sourceImageUri; // Fallback
      }
    }

    const lowConfInt = response.low_confidence ? 1 : 0;
    const responseJsonStr = JSON.stringify(response);

    await db.runAsync(
      'INSERT INTO analyses (id, created_at, image_uri, face_shape, confidence, low_confidence, response_json) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, createdAt, storedImageUri, response.face_shape, response.confidence, lowConfInt, responseJsonStr]
    );

    return id;
  },

  async listAnalyses(): Promise<SavedAnalysis[]> {
    const db = await getDb();
    const result = await db.getAllAsync<any>('SELECT * FROM analyses ORDER BY created_at DESC');
    
    return result.map(row => ({
      ...row,
      low_confidence: row.low_confidence === 1,
      response_json: JSON.parse(row.response_json)
    }));
  },

  async getAnalysis(id: string): Promise<SavedAnalysis | null> {
    const db = await getDb();
    const row = await db.getFirstAsync<any>('SELECT * FROM analyses WHERE id = ?', [id]);
    
    if (!row) return null;
    
    return {
      ...row,
      low_confidence: row.low_confidence === 1,
      response_json: JSON.parse(row.response_json)
    };
  },

  async deleteAnalysis(id: string): Promise<void> {
    const db = await getDb();
    const analysis = await this.getAnalysis(id);
    
    if (analysis) {
      try {
        await FileSystem.deleteAsync(analysis.image_uri, { idempotent: true });
      } catch (e) {
        console.warn('Failed to delete image file', e);
      }
      
      await db.runAsync('DELETE FROM analyses WHERE id = ?', [id]);
    }
  }
};
