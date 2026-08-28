import * as SQLite from 'expo-sqlite';
import * as FileSystem from 'expo-file-system';
import { Platform } from 'react-native';

export const IMAGES_DIR = ((FileSystem as any).documentDirectory || '') + 'analyses/';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDb() {
  if (db) return db;

  // Ensure image directory exists (Native only, web has no filesystem)
  if (Platform.OS !== 'web') {
    const dirInfo = await FileSystem.getInfoAsync(IMAGES_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(IMAGES_DIR, { intermediates: true });
    }
  }

  // Open DB
  db = await SQLite.openDatabaseAsync('faceform.db');

  // Initialize schema
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS analyses (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      image_uri TEXT NOT NULL,
      face_shape TEXT NOT NULL,
      confidence REAL NOT NULL,
      low_confidence INTEGER NOT NULL,
      response_json TEXT NOT NULL
    );
  `);

  return db;
}
