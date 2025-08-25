import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const Pricing: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="fiyatlandirma" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 mb-6">
            Yıllık Lisans Ücretlendirmesi
          </h2>
          <p className="text-xl text-purple-700 max-w-3xl mx-auto mb-8">
            İhtiyaçlarınıza uygun paketi seçin ve hemen başlayın.
          </p>
          
          {/* Pricing Info */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 border border-purple-100">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-purple-900 mb-4">
                  Yıllık Lisans ücreti 5.000 ₺
                </h3>
                <p className="text-lg text-purple-700 mb-2">(1 ilan için)</p>
                <p className="text-xl font-semibold text-purple-600">
                  Ek her ilan için +2.500 ₺
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-white rounded-xl border border-gray-100">
                  <div className="text-2xl mb-2">🌐</div>
                  <p className="text-sm font-semibold text-ink">Hosting</p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-gray-100">
                  <div className="text-2xl mb-2">🔗</div>
                  <p className="text-sm font-semibold text-ink">Domain</p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-gray-100">
                  <div className="text-2xl mb-2">🔌</div>
                  <p className="text-sm font-semibold text-ink">Entegrasyonlar</p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-gray-100">
                  <div className="text-2xl mb-2">📅</div>
                  <p className="text-sm font-semibold text-ink">Takvim Yönetim Paneli</p>
                </div>
              </div>
              
              <div className="text-center mt-6">
                <p className="text-lg font-semibold text-primary-600">
                  Hepsi dahil.
                </p>
              </div>
            </div>
          </div>
        </motion.div>




      </div>
    </section>
  );
};
