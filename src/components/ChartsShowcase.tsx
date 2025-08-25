import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const ChartsShowcase: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-6">
            Basit ve Anlaşılır Görselleştirmeler
          </h2>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Soft ve anlaşılır chart bileşenleri ile performansınızı bir bakışta izleyin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Rezervasyon Görünümü */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 bg-gray-50 rounded-2xl border border-gray-100"
          >
            <h3 className="text-xl font-semibold text-ink mb-6 text-center">
              Rezervasyon Görünümü
            </h3>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-muted">Rezervasyon istatistikleri</p>
              </div>
            </div>
          </motion.div>

          {/* KTB Bildirimi */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 bg-gray-50 rounded-2xl border border-gray-100"
          >
            <h3 className="text-xl font-semibold text-ink mb-6 text-center">
              KTB Bildirimi
            </h3>
            <div className="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-muted">Kimlik bildirim sistemi</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Chart Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
            <h4 className="text-lg font-semibold text-ink mb-2">Gerçek Zamanlı</h4>
            <p className="text-muted text-sm">
              Verilerinizi anlık olarak takip edin
            </p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
            <h4 className="text-lg font-semibold text-ink mb-2">Responsive</h4>
            <p className="text-muted text-sm">
              Tüm cihazlarda mükemmel görünüm
            </p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
            <h4 className="text-lg font-semibold text-ink mb-2">Özelleştirilebilir</h4>
            <p className="text-muted text-sm">
              Markanıza uygun renkler ve stiller
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
