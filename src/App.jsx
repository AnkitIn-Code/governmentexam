import { useRef } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useCalculator } from './hooks/useCalculator';
import { useHistory } from './hooks/useHistory';
import Header from './components/Header';
import Footer from './components/Footer';
import ExamSelector from './components/ExamSelector';
import ExamDetailsForm from './components/ExamDetailsForm';
import PerformanceForm from './components/PerformanceForm';
import LiveScoreBar from './components/LiveScoreBar';
import ResultCard from './components/ResultCard';
import Charts from './components/Charts';
import ActionButtons from './components/ActionButtons';
import History from './components/History';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const {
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
  } = useCalculator();
  const { history, saveToHistory, deleteEntry, clearAll } = useHistory();
  const resultRef = useRef(null);

  const handleCalculate = () => {
    const res = calculate();
    if (res) {
      saveToHistory(res);
      // Scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-500">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-400/10 dark:bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header isDark={isDark} toggleTheme={toggleTheme} />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
            {/* Left Column - Input */}
            <div className="space-y-5">
              <ExamSelector
                examName={examDetails.examName}
                onSelect={handleExamSelect}
              />
              <ExamDetailsForm
                examDetails={examDetails}
                errors={errors}
                onChange={updateExamDetail}
              />
              <PerformanceForm
                performance={performance}
                wrong={wrong}
                unattempted={unattempted}
                errors={errors}
                onChange={updatePerformance}
              />

              {/* Live Score Bar */}
              {liveScore && <LiveScoreBar liveScore={liveScore} />}

              {/* Action Buttons - Desktop */}
              <div className="hidden md:flex gap-3">
                <button
                  id="calculate-btn"
                  onClick={handleCalculate}
                  disabled={!isValid}
                  className="btn-primary flex-1 text-base py-4"
                >
                  <Calculator className="w-5 h-5" />
                  Calculate Score
                </button>
                <button
                  onClick={reset}
                  className="btn-secondary px-6 py-4"
                  id="desktop-reset-btn"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>

              {/* History */}
              <History
                history={history}
                onDelete={deleteEntry}
                onClearAll={clearAll}
              />
            </div>

            {/* Right Column - Results */}
            <div ref={resultRef} className="space-y-5">
              {showResult && result ? (
                <>
                  <ResultCard result={result} />
                  <Charts result={result} />
                  <ActionButtons result={result} onReset={reset} />
                </>
              ) : (
                <div className="glass-card p-8 md:p-12 text-center animate-fade-in hidden lg:block">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center animate-float">
                    <Calculator className="w-10 h-10 text-blue-500 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    Ready to Calculate
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                    Fill in your exam details and performance to see your predicted score with detailed analytics.
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>

      {/* Sticky Mobile Calculate Button */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200/50 dark:border-slate-700/30 z-50 no-print">
        <div className="flex gap-2.5">
          <button
            id="mobile-calculate-btn"
            onClick={handleCalculate}
            disabled={!isValid}
            className="btn-primary flex-1 py-4 text-base"
          >
            <Calculator className="w-5 h-5" />
            Calculate Score
          </button>
          <button
            onClick={reset}
            className="btn-secondary px-5 py-4"
            id="mobile-reset-btn"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
