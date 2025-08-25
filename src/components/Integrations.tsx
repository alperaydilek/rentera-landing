import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Icon } from './Icon';
import { Calendar, Shield, BarChart3 } from 'lucide-react';

const integrations = [
  {
    icon: Calendar,
    title: 'Takvim',
    description: 'Acentalarla entegre takvim yönetimi ve rezervasyon sistemi'
  },
  {
    icon: Shield,
    title: 'Kimlik Bildirim',
    description: 'Jandarma ile otomatik kimlik bildirim entegrasyonu'
  },
  {
    icon: BarChart3,
    title: 'Reklam & İçerik',
    description: 'Kampanya yönetimi ve içerik optimizasyonu'
  }
];

export const Integrations: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="entegrasyonlar" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 mb-6">
            Tam Entegre Çalışır
          </h2>
          <p className="text-xl text-purple-700 max-w-3xl mx-auto">
            Mevcut sistemlerinizle sorunsuz entegrasyon sağlayarak 
            iş akışınızı optimize edin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group text-center p-8 bg-white rounded-2xl border border-gray-100 hover:border-purple-200 card-hover"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-purple-100 rounded-2xl group-hover:bg-purple-200 transition-colors duration-300">
                  <Icon 
                    icon={integration.icon} 
                    size={32} 
                    className="text-purple-600" 
                  />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-purple-900 mb-4">
                {integration.title}
              </h3>
              <p className="text-purple-700 leading-relaxed">
                {integration.description}
              </p>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
};
