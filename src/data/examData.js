export const EXAM_PRESETS = {
  'SSC CGL': {
    totalQuestions: 100,
    maxMarks: 200,
    marksPerCorrect: 2,
    negativeMarks: 0.5,
  },
  'SSC CHSL': {
    totalQuestions: 100,
    maxMarks: 200,
    marksPerCorrect: 2,
    negativeMarks: 0.5,
  },
  'SSC MTS': {
    totalQuestions: 75,
    maxMarks: 150,
    marksPerCorrect: 2,
    negativeMarks: 0.5,
  },
  'CPO': {
    totalQuestions: 200,
    maxMarks: 200,
    marksPerCorrect: 1,
    negativeMarks: 0.25,
  },
  'RRB NTPC': {
    totalQuestions: 100,
    maxMarks: 100,
    marksPerCorrect: 1,
    negativeMarks: 0.33,
  },
  'RRB Group D': {
    totalQuestions: 100,
    maxMarks: 100,
    marksPerCorrect: 1,
    negativeMarks: 0.33,
  },
  'Banking PO': {
    totalQuestions: 100,
    maxMarks: 200,
    marksPerCorrect: 2,
    negativeMarks: 0.5,
  },
  'Banking Clerk': {
    totalQuestions: 100,
    maxMarks: 200,
    marksPerCorrect: 2,
    negativeMarks: 0.5,
  },
  'UPSC Prelims': {
    totalQuestions: 100,
    maxMarks: 200,
    marksPerCorrect: 2,
    negativeMarks: 0.66,
  },
  'State PSC': {
    totalQuestions: 150,
    maxMarks: 150,
    marksPerCorrect: 1,
    negativeMarks: 0.25,
  },
  'Custom Exam': {
    totalQuestions: '',
    maxMarks: '',
    marksPerCorrect: '',
    negativeMarks: '',
  },
};

export const GRADE_CONFIG = [
  { min: 90, label: 'Excellent', emoji: '🏆', color: 'from-yellow-400 to-amber-500' },
  { min: 75, label: 'Very Good', emoji: '⭐', color: 'from-green-400 to-emerald-500' },
  { min: 60, label: 'Good', emoji: '👍', color: 'from-blue-400 to-cyan-500' },
  { min: 40, label: 'Average', emoji: '🙂', color: 'from-orange-400 to-amber-500' },
  { min: 0, label: 'Needs Improvement', emoji: '📚', color: 'from-red-400 to-rose-500' },
];

export const PERFORMANCE_MESSAGES = [
  { min: 90, message: 'Outstanding Performance! You nailed it! 🎯' },
  { min: 75, message: 'Great Job! Keep up the excellent work! 💪' },
  { min: 60, message: 'Good Attempt! You\'re on the right track! 🚀' },
  { min: 40, message: 'Keep Practicing! Consistency is the key! 📖' },
  { min: 0, message: 'Better Luck Next Time! Don\'t give up! 💡' },
];

export function getGrade(percentage) {
  for (const grade of GRADE_CONFIG) {
    if (percentage >= grade.min) return grade;
  }
  return GRADE_CONFIG[GRADE_CONFIG.length - 1];
}

export function getPerformanceMessage(percentage) {
  for (const msg of PERFORMANCE_MESSAGES) {
    if (percentage >= msg.min) return msg.message;
  }
  return PERFORMANCE_MESSAGES[PERFORMANCE_MESSAGES.length - 1].message;
}
