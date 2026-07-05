import { ClipboardList } from 'lucide-react';
import { EXAM_PRESETS } from '../data/examData';

export default function ExamSelector({ examName, onSelect }) {
  const examNames = Object.keys(EXAM_PRESETS);

  return (
    <div className="glass-card p-5 md:p-6 animate-fade-in-up">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
          <ClipboardList className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Select Exam
        </h2>
      </div>

      <select
        id="exam-selector"
        value={examName}
        onChange={e => onSelect(e.target.value)}
        className="glass-select"
      >
        <option value="">Choose an exam...</option>
        {examNames.map(name => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}
