import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="no-print mt-12 pb-24 md:pb-8 text-center">
      <div className="glass-card max-w-md mx-auto px-6 py-4">
        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5 flex-wrap">
          Made for Competitive Exam Aspirants
          <Heart className="w-4 h-4 text-red-500 fill-red-500 inline-block animate-pulse" />
        </p>
      </div>
    </footer>
  );
}
