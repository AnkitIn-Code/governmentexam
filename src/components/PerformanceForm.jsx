import { UserCheck, Target, CheckCircle2, XOctagon, MinusCircle } from 'lucide-react';
import InputField from './InputField';

export default function PerformanceForm({ performance, wrong, unattempted, errors, onChange }) {
  return (
    <div className="glass-card p-5 md:p-6 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
          <UserCheck className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Your Performance
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        <InputField
          id="attempted"
          label="Questions Attempted"
          value={performance.attempted}
          onChange={v => onChange('attempted', v)}
          error={errors.attempted}
          placeholder="e.g. 80"
          icon={Target}
        />
        <InputField
          id="correct"
          label="Correct Answers"
          value={performance.correct}
          onChange={v => onChange('correct', v)}
          error={errors.correct}
          placeholder="e.g. 65"
          icon={CheckCircle2}
        />
        <InputField
          id="wrong"
          label="Wrong Answers"
          value={wrong}
          readOnly
          onChange={() => {}}
          placeholder="Auto"
          icon={XOctagon}
          suffix="auto"
        />
        <InputField
          id="unattempted"
          label="Unattempted"
          value={unattempted}
          readOnly
          onChange={() => {}}
          placeholder="Auto"
          icon={MinusCircle}
          suffix="auto"
        />
      </div>
    </div>
  );
}
