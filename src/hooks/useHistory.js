import { useState, useCallback } from 'react';

const STORAGE_KEY = 'examPredictor_history';

export function useHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveToHistory = useCallback((result) => {
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      date: new Date().toISOString(),
      examName: result.examName,
      totalQuestions: result.totalQuestions,
      attempted: result.attempted,
      correct: result.correct,
      wrong: result.wrong,
      unattempted: result.unattempted,
      score: result.score,
      maxMarks: result.maxMarks,
      percentage: result.percentage,
      accuracy: result.accuracy,
      attemptRate: result.attemptRate,
      grade: result.grade,
    };

    setHistory(prev => {
      const updated = [entry, ...prev];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteEntry = useCallback((id) => {
    setHistory(prev => {
      const updated = prev.filter(e => e.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { history, saveToHistory, deleteEntry, clearAll };
}
