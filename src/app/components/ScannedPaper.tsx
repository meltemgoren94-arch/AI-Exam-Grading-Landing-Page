import { motion } from "motion/react";
import { Check, X } from "lucide-react";

interface Question {
  number: number;
  answer: string;
  correct?: boolean;
}

interface ScannedPaperProps {
  questions: Question[];
  isAnswerKey?: boolean;
  showGrading?: boolean;
  className?: string;
}

export function ScannedPaper({ questions, isAnswerKey, showGrading, className = "" }: ScannedPaperProps) {
  return (
    <motion.div
      className={`relative bg-white shadow-2xl ${className}`}
      style={{
        transform: "perspective(1000px) rotateX(2deg)",
      }}
    >
      {/* Paper texture and scan effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white opacity-80" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjFmNWY5IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />

      {/* Folded corner effect */}
      <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-slate-300 to-slate-200 transform rotate-45 translate-x-6 -translate-y-6 shadow-lg" />

      <div className="relative p-8 space-y-4">
        {/* Header */}
        <div className="border-b-2 border-slate-300 pb-4 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg text-foreground" style={{ fontFamily: 'Courier New, monospace' }}>
                {isAnswerKey ? 'CEVAP ANAHTARI' : 'ÖĞRENCİ SINAV KAĞIDI'}
              </h3>
              <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: 'Courier New, monospace' }}>
                Matematik Final - Bahar 2026
              </p>
            </div>
            {!isAnswerKey && (
              <div className="text-right">
                <div className="text-sm text-muted-foreground" style={{ fontFamily: 'Courier New, monospace' }}>
                  Öğrenci No: 2024-1234
                </div>
                <div className="text-sm text-muted-foreground" style={{ fontFamily: 'Courier New, monospace' }}>
                  Ad Soyad: Ahmet Yılmaz
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-3">
          {questions.map((question, index) => (
            <motion.div
              key={question.number}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              className={`flex items-center justify-between p-3 rounded ${
                showGrading && question.correct !== undefined
                  ? question.correct
                    ? 'bg-green-50 border-l-4 border-green-500'
                    : 'bg-red-50 border-l-4 border-red-500'
                  : 'border-l-2 border-slate-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className="text-base text-slate-700"
                  style={{ fontFamily: 'Courier New, monospace' }}
                >
                  <span className="font-bold">Q{question.number}.</span>
                </div>
                <div className="flex gap-4">
                  {['A', 'B', 'C', 'D'].map((option) => (
                    <div
                      key={option}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm ${
                        question.answer === option
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-400 text-slate-400'
                      }`}
                      style={{ fontFamily: 'Courier New, monospace' }}
                    >
                      {question.answer === option && '✓'}
                    </div>
                  ))}
                </div>
              </div>

              {showGrading && question.correct !== undefined && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {question.correct ? (
                    <Check className="w-6 h-6 text-green-600" />
                  ) : (
                    <X className="w-6 h-6 text-red-600" />
                  )}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Scan artifacts */}
        <div className="absolute top-1/4 right-2 w-1 h-32 bg-slate-200 opacity-20 blur-sm" />
        <div className="absolute bottom-1/4 left-2 w-1 h-24 bg-slate-200 opacity-20 blur-sm" />
      </div>
    </motion.div>
  );
}
