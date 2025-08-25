import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Icon } from './Icon';
import { 
  Layout, 
  FileText, 
  Calendar, 
  Shield, 
  BarChart3, 
  Zap 
} from 'lucide-react';

const features = [
  {
    icon: Layout,
    title: 'Website Oluşturma',
    description: 'Markanıza uygun tek sayfalık web site. Hızlı, güvenilir, sade.'
  },
  {
    icon: FileText,
    title: 'İçerik Hazırlığı',
    description: 'Fiyatlar, villa bilgileri ve tüm içerikler ekibimiz tarafından özenle hazırlanır.'
  },
  {
    icon: Calendar,
    title: 'Acenta Takvim Entegrasyonu',
    description: '"Kiralama Takvimi İşbirliği" ile acentalarınızla takvim paylaşımı ve sorunsuz süreç.'
  },
  {
    icon: Shield,
    title: 'Jandarma Kimlik Bildirim Entegrasyonu',
    description: 'Yasal süreçlere uyumlu, entegre bildirim akışları.'
  },
  {
    icon: BarChart3,
    title: 'Reklam & İçerik Yönetimi',
    description: 'Kampanyalarınızı ve içerik planınızı tek yerden yönetin.'
  },
  {
    icon: Zap,
    title: 'Performans & SEO',
    description: 'Hızlı yükleme, temiz kod, arama motoru uyumu.'
  }
];

export const FeatureGrid: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ozellikler" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 mb-6">
            Neden Rentera?
          </h2>
          <p className="text-xl text-purple-700 max-w-3xl mx-auto">
            Villa ve apartman sahipleri için özel olarak tasarlanmış, 
            modern ve kullanıcı dostu çözümler.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 bg-gradient-to-br from-white to-purple-50/50 rounded-2xl border border-gray-100 hover:border-purple-200 card-hover"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-purple-100 rounded-xl group-hover:bg-purple-200 transition-colors duration-300">
                  <Icon 
                    icon={feature.icon} 
                    size={24} 
                    className="text-purple-600" 
                  />
                </div>
                <h3 className="text-xl font-semibold text-purple-900">
                  {feature.title}
                </h3>
              </div>
              <p className="text-purple-700 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
