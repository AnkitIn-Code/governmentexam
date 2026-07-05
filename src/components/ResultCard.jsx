import { Award, CheckCircle, XCircle, MinusCircle, Target, BarChart3, Percent } from 'lucide-react';
import CircularProgress from './CircularProgress';
import ProgressBar from './ProgressBar';
import AnimatedNumber from './AnimatedNumber';

function StatItem({ icon: Icon, label, value, color, suffix = '' }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/50 dark:bg-slate-800/50">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
        <Icon className="w-4.5 h-4.5 text-white" />
      </div>
      <div>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {typeof value === 'number' ? <AnimatedNumber value={value} decimals={value % 1 !== 0 ? 2 : 0} /> : value}
          {suffix}
        </p>
      </div>
    </div>
  );
}

export default function ResultCard({ result }) {
  if (!result) return null;

  const gradeColors = {
    'Excellent': 'from-yellow-500 to-amber-600',
    'Very Good': 'from-green-500 to-emerald-600',
    'Good': 'from-blue-500 to-cyan-600',
    'Average': 'from-orange-500 to-amber-600',
    'Needs Improvement': 'from-red-500 to-rose-600',
  };

  return (
    <div id="result-card" className="space-y-5 animate-scale-in">
      {/* Score Hero */}
      <div className="glass-card p-6 md:p-8 text-center animate-pulse-glow relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-500/10 dark:to-indigo-500/10" />
        <div className="relative z-10">
          <p className="text-xs font-semibold text-blue-500 dark:text-blue-400 uppercase tracking-widest mb-1">
            {result.examName}
          </p>
          <div className="my-4">
            <span className="text-6xl md:text-7xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent leading-none">
              <AnimatedNumber value={result.score} decimals={result.score % 1 !== 0 ? 2 : 0} duration={1500} />
            </span>
            <span className="text-xl md:text-2xl font-semibold text-slate-400 dark:text-slate-500 ml-1">
              / {result.maxMarks}
            </span>
          </div>
          <p className="text-lg font-bold text-slate-700 dark:text-slate-200">
            <AnimatedNumber value={result.percentage} decimals={2} duration={1500} />% Score
          </p>

          {/* Grade Badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r text-white font-semibold text-sm shadow-lg"
            style={{
              backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
            }}
          >
            <span className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r ${gradeColors[result.grade.label] || 'from-blue-500 to-indigo-600'} text-white font-semibold text-sm shadow-lg`}>
              <span className="text-xl">{result.grade.emoji}</span>
              {result.grade.label}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 italic">
            {result.performanceMessage}
          </p>
        </div>
      </div>

      {/* Circular Progress */}
      <div className="glass-card p-5 md:p-6">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-5 flex items-center gap-2">
          <Percent className="w-4 h-4 text-blue-500" />
          Score Breakdown
        </h3>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          <CircularProgress
            percentage={Math.min(result.percentage, 100)}
            color="#3b82f6"
            label="Percentage"
            delay={200}
          />
          <CircularProgress
            percentage={Math.min(result.accuracy, 100)}
            color="#10b981"
            label="Accuracy"
            delay={400}
          />
          <CircularProgress
            percentage={Math.min(result.attemptRate, 100)}
            color="#f59e0b"
            label="Attempt Rate"
            size={120}
            delay={600}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="glass-card p-5 md:p-6">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-indigo-500" />
          Detailed Statistics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          <StatItem icon={Target} label="Total Questions" value={result.totalQuestions} color="bg-slate-500" />
          <StatItem icon={CheckCircle} label="Attempted" value={result.attempted} color="bg-blue-500" />
          <StatItem icon={CheckCircle} label="Correct" value={result.correct} color="bg-emerald-500" />
          <StatItem icon={XCircle} label="Wrong" value={result.wrong} color="bg-red-500" />
          <StatItem icon={MinusCircle} label="Unattempted" value={result.unattempted} color="bg-amber-500" />
          <StatItem icon={Award} label="Accuracy" value={result.accuracy} color="bg-purple-500" suffix="%" />
        </div>
      </div>

      {/* Progress Bars */}
      <div className="glass-card p-5 md:p-6">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">
          Question Distribution
        </h3>
        <div className="space-y-4">
          <ProgressBar
            value={result.correct}
            max={result.totalQuestions}
            color="linear-gradient(90deg, #10b981, #34d399)"
            label="✅ Correct"
            delay={200}
          />
          <ProgressBar
            value={result.wrong}
            max={result.totalQuestions}
            color="linear-gradient(90deg, #ef4444, #f87171)"
            label="❌ Wrong"
            delay={400}
          />
          <ProgressBar
            value={result.unattempted}
            max={result.totalQuestions}
            color="linear-gradient(90deg, #f59e0b, #fbbf24)"
            label="⏭️ Unattempted"
            delay={600}
          />
        </div>
      </div>

      {/* Marks Statistics */}
      <div className="glass-card p-5 md:p-6">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">
          Marks Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/50 dark:border-emerald-700/30 text-center">
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-semibold mb-1">Positive Marks</p>
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
              +<AnimatedNumber value={result.positiveMarks} decimals={2} delay={200} />
            </p>
          </div>
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200/50 dark:border-red-700/30 text-center">
            <p className="text-[10px] text-red-600 dark:text-red-400 uppercase tracking-wider font-semibold mb-1">Negative Marks Lost</p>
            <p className="text-2xl font-bold text-red-700 dark:text-red-300">
              -<AnimatedNumber value={result.negativeMarksLost} decimals={2} delay={400} />
            </p>
          </div>
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-700/30 text-center">
            <p className="text-[10px] text-blue-600 dark:text-blue-400 uppercase tracking-wider font-semibold mb-1">Net Score</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              <AnimatedNumber value={result.score} decimals={2} delay={600} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
