import { AnswerMap, AssessmentResult, UserProfile } from '../types/aptitude';

const STORAGE_KEYS = {
  draftAnswers: 'pathwise_draft_answers_v1',
  draftProfile: 'pathwise_draft_profile_v1',
  history: 'pathwise_results_history_v1',
  savedCareers: 'pathwise_saved_careers_v1',
} as const;

export const DEFAULT_PROFILE: UserProfile = {
  name: '',
  stage: 'High School',
  curiosity: 'Open to Anything',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
}

export function loadDraftAnswers(): AnswerMap {
  return safeRead<AnswerMap>(STORAGE_KEYS.draftAnswers, {});
}

export function saveDraftAnswers(answers: AnswerMap): void {
  safeWrite(STORAGE_KEYS.draftAnswers, answers);
}

export function clearDraftAnswers(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.draftAnswers);
  } catch {
    // Ignore
  }
}

export function loadDraftProfile(): UserProfile {
  return safeRead<UserProfile>(STORAGE_KEYS.draftProfile, DEFAULT_PROFILE);
}

export function saveDraftProfile(profile: UserProfile): void {
  safeWrite(STORAGE_KEYS.draftProfile, profile);
}

export function loadResultsHistory(): AssessmentResult[] {
  return safeRead<AssessmentResult[]>(STORAGE_KEYS.history, []);
}

export function saveResultToHistory(result: AssessmentResult): AssessmentResult[] {
  const existing = loadResultsHistory();
  const next = [result, ...existing].slice(0, 12);
  safeWrite(STORAGE_KEYS.history, next);
  return next;
}

export function loadSavedCareers(): string[] {
  return safeRead<string[]>(STORAGE_KEYS.savedCareers, []);
}

export function saveSavedCareers(ids: string[]): void {
  safeWrite(STORAGE_KEYS.savedCareers, ids);
}
