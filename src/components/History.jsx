import { useState } from 'react';
import { History as HistoryIcon, Trash2, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';

export default function History({ history, onDelete, onClearAll }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (history.length === 0) return null;

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getGradeEmoji = (percentage) => {
    if (percentage >= 90) return '🏆';
    if (percentage >= 75) return '⭐';
    if (percentage >= 60) return '👍';
    if (percentage >= 40) return '🙂';
    return '📚';
  };

  return (
    <div className="glass-card p-5 md:p-6 animate-fade-in-up no-print">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(p => !p)}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
            <HistoryIcon className="w-4.5 h-4.5 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
            History
            <span className="ml-2 text-xs font-normal text-slate-400">({history.length})</span>
          </h2>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-slate-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" />
        )}
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-3 animate-fade-in">
          {history.map(entry => (
            <div
              key={entry.id}
              className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/30 group hover:border-blue-300/50 dark:hover:border-blue-600/30 transition-all"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-base">{getGradeEmoji(entry.percentage)}</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {entry.examName}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <span>{formatDate(entry.date)}</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {entry.score}/{entry.maxMarks}
                  </span>
                  <span>{entry.percentage}%</span>
                </div>
              </div>
              <button
                onClick={e => {
                  e.stopPropagation();
                  onDelete(entry.id);
                }}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all opacity-0 group-hover:opacity-100"
                aria-label="Delete entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          {/* Clear All */}
          <div className="pt-2">
            {!showConfirm ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="btn-danger w-full text-sm"
              >
                <Trash2 className="w-4 h-4" /> Clear All History
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200/50 dark:border-red-700/30 animate-scale-in">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  <p className="text-sm font-medium text-red-700 dark:text-red-300">
                    Delete all history?
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onClearAll();
                      setShowConfirm(false);
                    }}
                    className="btn-danger flex-1 text-sm"
                  >
                    Yes, Delete All
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="btn-secondary flex-1 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
