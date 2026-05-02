import { motion } from "motion/react";
import { Lightbulb } from "lucide-react";

export function AcademicInsights() {
  return (
    <section className="py-20 px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary/90 backdrop-blur rounded-3xl p-12 border border-white/10"
        >
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl text-white mb-4">
                Akademisyon Görüşleri Postildi
              </h2>
              <p className="text-lg text-white/80 leading-relaxed">
                "Yapay zeka destekli değerlendirme sistemleri, akademik değerlendirmelerde
                objektifliği artırırken, eğitimcilerin zamanını daha verimli kullanmalarını
                sağlıyor. Özellikle büyük sınıflarda tutarlı ve adil değerlendirme için kritik
                bir araç haline geldi." - Eğitim Teknolojileri Araştırma Merkezi, 2025
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
