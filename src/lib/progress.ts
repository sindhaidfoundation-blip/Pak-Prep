import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'pak-prep-progress-v1';
export type QuizResult = { id: string; score: number; total: number; completedAt: string };
export type Progress = {
  bookmarks: string[];
  completedQuizIds: string[];
  quizResults?: QuizResult[];
  lastOpenedAt?: string;
};
const empty: Progress = { bookmarks: [], completedQuizIds: [], quizResults: [] };

// Serialize read-modify-write operations so quick consecutive taps cannot overwrite each other.
let mutationQueue: Promise<unknown> = Promise.resolve();

export async function getProgress(): Promise<Progress> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return { ...empty };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...empty };
    const value = parsed as Record<string, unknown>;
    const quizResults = Array.isArray(value.quizResults)
      ? value.quizResults.filter((item): item is QuizResult => {
          if (!item || typeof item !== 'object') return false;
          const result = item as Record<string, unknown>;
          return typeof result.id === 'string'
            && typeof result.score === 'number'
            && Number.isFinite(result.score)
            && typeof result.total === 'number'
            && Number.isFinite(result.total)
            && typeof result.completedAt === 'string';
        })
      : [];
    return {
      bookmarks: Array.isArray(value.bookmarks)
        ? [...new Set(value.bookmarks.filter((x): x is string => typeof x === 'string'))]
        : [],
      completedQuizIds: Array.isArray(value.completedQuizIds)
        ? [...new Set(value.completedQuizIds.filter((x): x is string => typeof x === 'string'))]
        : [],
      quizResults,
      ...(typeof value.lastOpenedAt === 'string' ? { lastOpenedAt: value.lastOpenedAt } : {}),
    };
  } catch {
    return { ...empty };
  }
}

export async function saveProgress(progress: Progress): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(progress));
}

export async function updateProgress(
  update: (current: Progress) => Progress,
): Promise<Progress> {
  const operation = mutationQueue.then(async () => {
    const current = await getProgress();
    const next = update(current);
    await saveProgress(next);
    return next;
  });
  mutationQueue = operation.then(() => undefined, () => undefined);
  return operation;
}

export async function toggleBookmark(id: string): Promise<Progress> {
  return updateProgress(current => ({
    ...current,
    bookmarks: current.bookmarks.includes(id)
      ? current.bookmarks.filter(item => item !== id)
      : [...current.bookmarks, id],
  }));
}
