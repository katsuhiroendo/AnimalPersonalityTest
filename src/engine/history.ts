import { isValidAnimalId } from '../data/animals';
import type { AnimalId } from '../types/personality';

/** One saved diagnosis, kept only on this device (newest first, max 50). */
export interface HistoryEntry {
  key: string;
  at: string;
  animalId: AnimalId;
  /** Encoded 5D vector (`O-C-E-A-N`) */
  vector: string;
  /** Scale version of `vector` (missing = legacy v2 raw scores) */
  scale?: string;
  matchPercent: number;
  nickname?: string;
}

const STORAGE_KEY = 'anima-flora:history:v1';
const MAX_ENTRIES = 50;

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed.filter((e) => e && isValidAnimalId(e.animalId)) : [];
  } catch {
    return [];
  }
}

function save(list: HistoryEntry[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX_ENTRIES)));
  } catch {
    // storage full or disabled: history is best-effort
  }
}

export function addHistory(entry: Omit<HistoryEntry, 'key'>): HistoryEntry[] {
  const item: HistoryEntry = { ...entry, key: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}` };
  const next = [item, ...loadHistory()].slice(0, MAX_ENTRIES);
  save(next);
  return next;
}

export function removeHistory(key: string): HistoryEntry[] {
  const next = loadHistory().filter((e) => e.key !== key);
  save(next);
  return next;
}

export function formatHistoryDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
