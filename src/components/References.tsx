import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { references } from '../data/references';

export const References: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="referanslar" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-6">
            Yaptığımız Siteler
          </h2>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Başarıyla tamamladığımız projelerden örnekler
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          <div className="flex gap-8 animate-scroll">
            {[...references, ...references].map((reference, index) => (
              <motion.div
                key={`${reference.id}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex-shrink-0 w-80 p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary-200 card-hover"
              >
                {/* Cover Image */}
                <div className="w-full h-32 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl mb-4 flex items-center justify-center">
                  <div className="text-4xl">{reference.logo}</div>
                </div>

                {/* Site Info */}
                <div className="text-center mb-4">
                  <h4 className="text-lg font-semibold text-ink mb-1">
                    {reference.name}
                  </h4>
                  <p className="text-sm text-muted">
                    {reference.company}
                  </p>
                </div>

                {/* Comment */}
                <p className="text-muted text-sm leading-relaxed text-center italic">
                  "{reference.comment}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          <div className="text-center p-6 bg-white rounded-2xl border border-gray-100">
            <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
            <p className="text-sm text-muted">Mutlu Müşteri</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-gray-100">
            <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
            <p className="text-sm text-muted">Oluşturulan Site</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-gray-100">
            <div className="text-3xl font-bold text-primary-600 mb-2">99.9%</div>
            <p className="text-sm text-muted">Uptime</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-gray-100">
            <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
            <p className="text-sm text-muted">Destek</p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="max-w-2xl mx-auto p-8 bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl border border-primary-100">
            <h3 className="text-2xl font-semibold text-ink mb-4">
              Siz de Başarı Hikayemizin Bir Parçası Olun
            </h3>
            <p className="text-muted mb-6">
              Rentera ile villanızın rezervasyonlarını artırın ve 
              müşteri deneyimini iyileştirin.
            </p>
            <button 
              onClick={() => {
                const element = document.querySelector('#form');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors duration-200 focus-ring"
            >
              Hemen Başlayın
            </button>
          </div>
        </motion.div>


      </div>
    </section>
  );
};
