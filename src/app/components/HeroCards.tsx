import { motion } from "motion/react";
import { FileCheck, Eye, BookOpen } from "lucide-react";

const cards = [
  {
    icon: FileCheck,
    title: "Sınav Uygun",
    description: "Çoktan seçmeli, açık uçlu ve karma sınavlar için optimize edilmiş değerlendirme sistemi",
  },
  {
    icon: Eye,
    title: "Anlaşılır Görüşler",
    description: "Öğrenci performansını detaylı raporlar ve görselleştirmelerle analiz edin",
  },
  {
    icon: BookOpen,
    title: "Bilime Dayandırılır",
    description: "Akademik araştırmalarla desteklenen güvenilir değerlendirme algoritmaları",
  },
];

export function HeroCards() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-12">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + index * 0.1 }}
          className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-all"
        >
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
            <card.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
          </div>
          <h3 className="text-lg text-foreground mb-2">{card.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {card.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
