import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icon';
import { Eye } from 'lucide-react';

const themeConfigs = [
  {
    id: 'breeze',
    name: 'Breeze',
    description: 'Modern mor tonları ile profesyonel görünüm',
    preview: 'bg-gradient-to-br from-purple-50 to-purple-100',
    accent: 'bg-purple-500',
    coverImage: '🏖️'
  },
  {
    id: 'sage',
    name: 'Sage',
    description: 'Doğal yeşil tonları ile sakin ve huzurlu atmosfer',
    preview: 'bg-gradient-to-br from-green-50 to-green-100',
    accent: 'bg-green-500',
    coverImage: '🏡'
  },
  {
    id: 'lavender',
    name: 'Lavender',
    description: 'Zarif mor tonları ile lüks ve sofistike tasarım',
    preview: 'bg-gradient-to-br from-purple-50 to-purple-100',
    accent: 'bg-purple-500',
    coverImage: '✨'
  }
];

export const ThemesShowcase: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();

  return (
    <section id="temalar" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 mb-6">
            Temanı Seç, Sipariş Ver, Hazır!
          </h2>
          <p className="text-xl text-purple-700 max-w-3xl mx-auto">
            Breeze, Sage veya Lavender temalarından birini seçin. 
            Renkleri ve blokları markanıza uyarlayın.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {themeConfigs.map((themeConfig, index) => (
            <motion.div
              key={themeConfig.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`group relative bg-white rounded-2xl border-2 transition-all duration-300 card-hover overflow-hidden ${
                theme === themeConfig.id 
                  ? 'border-purple-500 shadow-lg' 
                  : 'border-gray-100 hover:border-purple-200'
              }`}
            >
              {/* Theme Cover Image */}
              <div className={`w-full h-48 ${themeConfig.preview} relative overflow-hidden flex items-center justify-center`}>
                <div className="text-6xl">{themeConfig.coverImage}</div>
              </div>

              {/* Theme Info */}
              <div className="p-6">
                <div className="text-center mb-4">
                  <h3 className="text-2xl font-semibold text-purple-900 mb-2">
                    {themeConfig.name}
                  </h3>
                  <p className="text-purple-700 text-sm leading-relaxed">
                    {themeConfig.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 focus-ring">
                    <Icon icon={Eye} size={14} />
                    Demo'yu İncele
                  </button>
                  <button
                    onClick={() => {
                      const element = document.querySelector('#form');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-all duration-200 focus-ring"
                  >
                    Sipariş Ver
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Theme Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 p-8 bg-purple-50 rounded-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-lg font-semibold text-purple-900 mb-2">Kolay Özelleştirme</h4>
              <p className="text-purple-700 text-sm">
                Renkleri ve stilleri tek tıkla değiştirin
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-purple-900 mb-2">Responsive Tasarım</h4>
              <p className="text-purple-700 text-sm">
                Tüm cihazlarda mükemmel görünüm
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-purple-900 mb-2">Hızlı Yükleme</h4>
              <p className="text-purple-700 text-sm">
                Optimize edilmiş performans
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
