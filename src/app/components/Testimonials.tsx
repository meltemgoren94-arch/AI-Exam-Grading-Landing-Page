import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dekan",
    role: "Tokat Üniversitesi Mühendislik Fakültesi",
    institution: "2025",
    content: "Yapay zeka destekli değerlendirme sistemleri, akademik değerlendirmelerde objektifliği artırırken, biz eğitimcilerin zamanını daha verimli kullanmalarını sağlıyor. Özellikle büyük sınıflarda tutarlı ve adil değerlendirme için kritik bir araç haline geldi.",
    rating: 5,
  }
];

export function Testimonials() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-primary to-primary/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl text-white">
              Akademisyenlerin Tercihi
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mt-4">
              Değerlendirme sürecini otomatikleştiren binlerce akademisyene katılın
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-8 max-w-3xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-white/90 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              <div>
                <div className="text-white">{testimonial.name}</div>
                <div className="text-sm text-indigo-200">{testimonial.role}</div>
                <div className="text-sm text-indigo-300">{testimonial.institution}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
