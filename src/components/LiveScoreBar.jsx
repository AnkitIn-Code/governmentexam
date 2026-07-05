import { Zap } from 'lucide-react';

export default function LiveScoreBar({ liveScore }) {
  if (!liveScore) return null;

  return (
    <div className="glass-card p-4 animate-fade-in border-l-4 border-blue-500">
      <div className="flex items-center gap-2 mb-2">
        <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          Live Preview
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Score</p>
          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{liveScore.score}</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Percentage</p>
          <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{liveScore.percentage}%</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Accuracy</p>
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{liveScore.accuracy}%</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Attempt Rate</p>
          <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{liveScore.attemptRate}%</p>
        </div>
      </div>
    </div>
  );
}
