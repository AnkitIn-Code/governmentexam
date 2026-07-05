import { useState, useMemo, useCallback } from 'react';
import { EXAM_PRESETS, getGrade, getPerformanceMessage } from '../data/examData';

const initialExamDetails = {
  examName: '',
  totalQuestions: '',
  maxMarks: '',
  marksPerCorrect: '',
  negativeMarks: '',
  bonusMarks: '',
};

const initialPerformance = {
  attempted: '',
  correct: '',
};

export function useCalculator() {
  const [examDetails, setExamDetails] = useState(initialExamDetails);
  const [performance, setPerformance] = useState(initialPerformance);
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // Derived computed values
  const wrong = useMemo(() => {
    const a = Number(performance.attempted);
    const c = Number(performance.correct);
    if (!isNaN(a) && !isNaN(c) && a >= 0 && c >= 0 && a >= c) {
      return a - c;
    }
    return 0;
  }, [performance.attempted, performance.correct]);

  const unattempted = useMemo(() => {
    const t = Number(examDetails.totalQuestions);
    const a = Number(performance.attempted);
    if (!isNaN(t) && !isNaN(a) && t >= 0 && a >= 0 && t >= a) {
      return t - a;
    }
    return 0;
  }, [examDetails.totalQuestions, performance.attempted]);

  // Validation
  const errors = useMemo(() => {
    const errs = {};
    const tq = Number(examDetails.totalQuestions);
    const mm = Number(examDetails.maxMarks);
    const mpc = Number(examDetails.marksPerCorrect);
    const nm = Number(examDetails.negativeMarks);
    const att = Number(performance.attempted);
    const cor = Number(performance.correct);

    if (examDetails.totalQuestions !== '' && (isNaN(tq) || tq <= 0))
      errs.totalQuestions = 'Must be a positive number';
    if (examDetails.maxMarks !== '' && (isNaN(mm) || mm <= 0))
      errs.maxMarks = 'Must be a positive number';
    if (examDetails.marksPerCorrect !== '' && (isNaN(mpc) || mpc < 0))
      errs.marksPerCorrect = 'Cannot be negative';
    if (examDetails.negativeMarks !== '' && (isNaN(nm) || nm < 0))
      errs.negativeMarks = 'Cannot be negative';

    if (performance.attempted !== '' && (isNaN(att) || att < 0))
      errs.attempted = 'Cannot be negative';
    else if (performance.attempted !== '' && !isNaN(tq) && att > tq)
      errs.attempted = 'Cannot exceed total questions';

    if (performance.correct !== '' && (isNaN(cor) || cor < 0))
      errs.correct = 'Cannot be negative';
    else if (performance.correct !== '' && !isNaN(att) && cor > att)
      errs.correct = 'Cannot exceed attempted';

    return errs;
  }, [examDetails, performance]);

  const isValid = useMemo(() => {
    const hasErrors = Object.keys(errors).length > 0;
    const allFilled =
      examDetails.totalQuestions !== '' &&
      examDetails.maxMarks !== '' &&
      examDetails.marksPerCorrect !== '' &&
      examDetails.negativeMarks !== '' &&
      performance.attempted !== '' &&
      performance.correct !== '';
    return !hasErrors && allFilled;
  }, [errors, examDetails, performance]);

  // Live score calculation
  const liveScore = useMemo(() => {
    if (!isValid) return null;

    const tq = Number(examDetails.totalQuestions);
    const mm = Number(examDetails.maxMarks);
    const mpc = Number(examDetails.marksPerCorrect);
    const nm = Number(examDetails.negativeMarks);
    const bonus = Number(examDetails.bonusMarks) || 0;
    const att = Number(performance.attempted);
    const cor = Number(performance.correct);
    const wr = att - cor;
    const unat = tq - att;

    const rawScore = (cor * mpc) - (wr * nm) + bonus;
    const score = Math.max(0, parseFloat(rawScore.toFixed(2)));
    const percentage = mm > 0 ? parseFloat(((score / mm) * 100).toFixed(2)) : 0;
    const accuracy = att > 0 ? parseFloat(((cor / att) * 100).toFixed(2)) : 0;
    const attemptRate = tq > 0 ? parseFloat(((att / tq) * 100).toFixed(2)) : 0;

    return {
      score,
      percentage,
      accuracy,
      attemptRate,
    };
  }, [isValid, examDetails, performance]);

  const handleExamSelect = useCallback((examName) => {
    if (examName && EXAM_PRESETS[examName]) {
      const preset = EXAM_PRESETS[examName];
      setExamDetails({
        examName,
        totalQuestions: preset.totalQuestions !== '' ? String(preset.totalQuestions) : '',
        maxMarks: preset.maxMarks !== '' ? String(preset.maxMarks) : '',
        marksPerCorrect: preset.marksPerCorrect !== '' ? String(preset.marksPerCorrect) : '',
        negativeMarks: preset.negativeMarks !== '' ? String(preset.negativeMarks) : '',
        bonusMarks: '',
      });
    } else {
      setExamDetails(prev => ({ ...prev, examName }));
    }
    setShowResult(false);
    setResult(null);
  }, []);

  const updateExamDetail = useCallback((field, value) => {
    setExamDetails(prev => ({ ...prev, [field]: value }));
  }, []);

  const updatePerformance = useCallback((field, value) => {
    setPerformance(prev => ({ ...prev, [field]: value }));
  }, []);

  const calculate = useCallback(() => {
    if (!isValid) return;

    const tq = Number(examDetails.totalQuestions);
    const mm = Number(examDetails.maxMarks);
    const mpc = Number(examDetails.marksPerCorrect);
    const nm = Number(examDetails.negativeMarks);
    const bonus = Number(examDetails.bonusMarks) || 0;
    const att = Number(performance.attempted);
    const cor = Number(performance.correct);
    const wr = att - cor;
    const unat = tq - att;

    const positiveMarks = parseFloat((cor * mpc).toFixed(2));
    const negativeMarksLost = parseFloat((wr * nm).toFixed(2));
    const rawScore = positiveMarks - negativeMarksLost + bonus;
    const score = Math.max(0, parseFloat(rawScore.toFixed(2)));
    const percentage = mm > 0 ? parseFloat(((score / mm) * 100).toFixed(2)) : 0;
    const accuracy = att > 0 ? parseFloat(((cor / att) * 100).toFixed(2)) : 0;
    const attemptRate = tq > 0 ? parseFloat(((att / tq) * 100).toFixed(2)) : 0;
    const wrongPercentage = att > 0 ? parseFloat(((wr / att) * 100).toFixed(2)) : 0;

    const grade = getGrade(percentage);
    const performanceMsg = getPerformanceMessage(percentage);

    const newResult = {
      examName: examDetails.examName || 'Custom Exam',
      totalQuestions: tq,
      maxMarks: mm,
      attempted: att,
      correct: cor,
      wrong: wr,
      unattempted: unat,
      positiveMarks,
      negativeMarksLost,
      bonusMarks: bonus,
      score,
      percentage,
      accuracy,
      attemptRate,
      wrongPercentage,
      grade,
      performanceMessage: performanceMsg,
    };

    setResult(newResult);
    setShowResult(true);
    return newResult;
  }, [isValid, examDetails, performance]);

  const reset = useCallback(() => {
    setExamDetails(initialExamDetails);
    setPerformance(initialPerformance);
    setResult(null);
    setShowResult(false);
  }, []);

  return {
    examDetails,
    performance,
    result,
    showResult,
    wrong,
    unattempted,
    errors,
    isValid,
    liveScore,
    handleExamSelect,
    updateExamDetail,
    updatePerformance,
    calculate,
    reset,
    setShowResult,
  };
}
