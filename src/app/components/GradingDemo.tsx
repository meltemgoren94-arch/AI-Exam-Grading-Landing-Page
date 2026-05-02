import { motion, AnimatePresence } from "motion/react";
import { FileText, Camera, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { ScannedPaper } from "./ScannedPaper";
import { Button } from "./Button";

const answerKeyData = [
  { number: 1, answer: "B" },
  { number: 2, answer: "A" },
  { number: 3, answer: "D" },
  { number: 4, answer: "C" },
  { number: 5, answer: "B" },
];

const studentAnswersData = [
  { number: 1, answer: "B", correct: true },
  { number: 2, answer: "C", correct: false },
  { number: 3, answer: "D", correct: true },
  { number: 4, answer: "C", correct: true },
  { number: 5, answer: "A", correct: false },
];

export function GradingDemo() {
  const [stage, setStage] = useState<"idle" | "upload" | "preview" | "grading">("idle");
  const [isLoading, setIsLoading] = useState(false);

  const startDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStage("upload");
    }, 2000);
  };

  useEffect(() => {
    if (stage === "upload") {
      const timer = setTimeout(() => setStage("preview"), 2000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === "preview") {
      const timer = setTimeout(() => setStage("grading"), 1500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === "grading") {
      const timer = setTimeout(() => {
        setStage("idle");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl text-foreground">
            Nasıl Çalışır?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Otomatik değerlendirme için üç basit adım
          </p>
        </div>

        {stage === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={startDemo}
              disabled={isLoading}
              className="min-w-[200px]"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Demo Yükleniyor...
                </div>
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  Demoyu İzleyin
                </>
              )}
            </Button>
          </motion.div>
        )}

        {stage !== "idle" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-center"
            >
              <div className="w-full max-w-md">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl text-foreground">Cevap Anahtarı</h3>
                </div>
                <ScannedPaper questions={answerKeyData} isAnswerKey />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-center"
            >
              <div className="w-full max-w-md">
                <AnimatePresence mode="wait">
                  {stage === "upload" && (
                    <motion.div
                      key="upload"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20"
                    >
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <Camera className="w-10 h-10 text-primary" />
                        </motion.div>
                      </div>
                      <div>
                        <h3 className="text-xl text-foreground mb-2">Sınav Kağıdı Taranıyor</h3>
                        <p className="text-muted-foreground">Öğrenci cevapları işleniyor...</p>
                      </div>
                      <div className="w-64">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 2 }}
                          className="h-1 bg-primary rounded-full"
                        />
                      </div>
                    </motion.div>
                  )}

                  {stage === "preview" && (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Camera className="w-5 h-5 text-primary" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl text-foreground">Taranan Sınav</h3>
                      </div>
                      <ScannedPaper
                        questions={studentAnswersData.map(q => ({ number: q.number, answer: q.answer }))}
                      />
                    </motion.div>
                  )}

                  {stage === "grading" && (
                    <motion.div
                      key="grading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-primary" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl text-foreground">Değerlendirme Sonuçları</h3>
                      </div>
                      <ScannedPaper
                        questions={studentAnswersData}
                        showGrading
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="mt-6 p-4 bg-primary/5 rounded-lg text-center border border-primary/20"
                      >
                        <div className="text-2xl text-foreground">
                          Puan: {studentAnswersData.filter((a) => a.correct).length}/
                          {studentAnswersData.length}
                        </div>
                        <div className="text-sm text-primary mt-1">%60 - Başarılı</div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
