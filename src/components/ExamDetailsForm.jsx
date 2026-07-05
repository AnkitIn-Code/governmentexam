import { Settings, Hash, Trophy, CheckCircle, XCircle, Gift } from 'lucide-react';
import InputField from './InputField';

export default function ExamDetailsForm({ examDetails, errors, onChange }) {
  return (
    <div className="glass-card p-5 md:p-6 animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center">
          <Settings className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Exam Details
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        <InputField
          id="totalQuestions"
          label="Total Questions"
          value={examDetails.totalQuestions}
          onChange={v => onChange('totalQuestions', v)}
          error={errors.totalQuestions}
          placeholder="e.g. 100"
          icon={Hash}
        />
        <InputField
          id="maxMarks"
          label="Maximum Marks"
          value={examDetails.maxMarks}
          onChange={v => onChange('maxMarks', v)}
          error={errors.maxMarks}
          placeholder="e.g. 200"
          icon={Trophy}
        />
        <InputField
          id="marksPerCorrect"
          label="Marks / Correct"
          value={examDetails.marksPerCorrect}
          onChange={v => onChange('marksPerCorrect', v)}
          error={errors.marksPerCorrect}
          placeholder="e.g. 2"
          icon={CheckCircle}
        />
        <InputField
          id="negativeMarks"
          label="Negative Marks"
          value={examDetails.negativeMarks}
          onChange={v => onChange('negativeMarks', v)}
          error={errors.negativeMarks}
          placeholder="e.g. 0.5"
          icon={XCircle}
        />
        <div className="col-span-2">
          <InputField
            id="bonusMarks"
            label="Bonus Marks (Optional)"
            value={examDetails.bonusMarks}
            onChange={v => onChange('bonusMarks', v)}
            placeholder="0"
            icon={Gift}
          />
        </div>
      </div>
    </div>
  );
}
