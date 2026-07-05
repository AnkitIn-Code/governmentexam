import { Copy, Share2, Printer, Download, RotateCcw } from 'lucide-react';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';

export default function ActionButtons({ result, onReset }) {
  if (!result) return null;

  const getResultText = () => {
    return `📊 Exam Score Predictor Result
━━━━━━━━━━━━━━━━━━━━━━━
📝 Exam: ${result.examName}
📋 Total Questions: ${result.totalQuestions}
✅ Attempted: ${result.attempted}
✔️ Correct: ${result.correct}
❌ Wrong: ${result.wrong}
⏭️ Unattempted: ${result.unattempted}
🎯 Accuracy: ${result.accuracy}%
📊 Attempt Rate: ${result.attemptRate}%
━━━━━━━━━━━━━━━━━━━━━━━
🏆 Final Score: ${result.score} / ${result.maxMarks}
📈 Percentage: ${result.percentage}%
🏅 Grade: ${result.grade.emoji} ${result.grade.label}
━━━━━━━━━━━━━━━━━━━━━━━
${result.performanceMessage}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getResultText());
      alert('Result copied to clipboard! 📋');
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = getResultText();
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Result copied! 📋');
    }
  };

  const handleShare = async () => {
    const text = getResultText();
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My Exam Score', text });
      } catch {
        // User cancelled
      }
    } else {
      handleCopy();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('result-card');
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
      pdf.save(`ExamScore_${result.examName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF. Please try printing instead.');
    }
  };

  return (
    <div className="flex flex-wrap gap-2 justify-center animate-fade-in-up">
      <button onClick={handleCopy} className="btn-secondary" id="copy-btn">
        <Copy className="w-4 h-4" /> Copy
      </button>
      <button onClick={handleShare} className="btn-secondary" id="share-btn">
        <Share2 className="w-4 h-4" /> Share
      </button>
      <button onClick={handlePrint} className="btn-secondary" id="print-btn">
        <Printer className="w-4 h-4" /> Print
      </button>
      <button onClick={handleDownloadPDF} className="btn-secondary" id="download-btn">
        <Download className="w-4 h-4" /> PDF
      </button>
      <button onClick={onReset} className="btn-danger" id="reset-btn">
        <RotateCcw className="w-4 h-4" /> Reset
      </button>
    </div>
  );
}
