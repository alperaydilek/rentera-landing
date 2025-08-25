import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { Icon } from './Icon';
import { ArrowRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background Layers */}
      <Parallax speed={-10} className="absolute inset-0">
        <div className="absolute inset-0 gradient-bg" />
      </Parallax>
      
      <Parallax speed={-5} className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 bg-opacity-30 rounded-full blur-3xl animate-blob" />
      </Parallax>
      
      <Parallax speed={-3} className="absolute inset-0">
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-200 bg-opacity-30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
      </Parallax>
      
      <Parallax speed={-7} className="absolute inset-0">
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-blue-200 bg-opacity-30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
      </Parallax>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3"
          >
                         {['Parallax', 'Responsive', 'Soft UI', 'SEO-hazır'].map((badge, index) => (
               <span
                 key={badge}
                 className="px-4 py-2 bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-30 rounded-full text-sm font-medium text-ink"
                 style={{
                   animationDelay: `${0.3 + index * 0.1}s`
                 }}
               >
                 {badge}
               </span>
             ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-purple-900 leading-tight text-balance"
          >
            Kendi ilanınıza ait bir websiteniz olsun istemez misiniz?
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl sm:text-2xl text-purple-700 max-w-4xl mx-auto leading-relaxed"
          >
            Rentera ile villanız/apartınız için tek sayfalık, hızlı ve modern bir web sitesi. 
            Acentalara entegre takvim yönetimi ve kimlik bildirim sistemiyle tam uyum.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button 
              onClick={() => {
                const element = document.querySelector('#temalar');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center gap-3 px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl focus-ring"
            >
              Temaları Gör
              <Icon 
                icon={ArrowRight} 
                size={20} 
                className="group-hover:translate-x-1 transition-transform duration-300" 
              />
            </button>
            
            <button 
              onClick={() => {
                const element = document.querySelector('#ozellikler');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center gap-3 px-8 py-4 bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-30 hover:bg-white hover:bg-opacity-30 text-ink font-semibold rounded-2xl transition-all duration-300 focus-ring"
            >
              <Icon icon={Play} size={20} />
              Özellikleri Gör
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-ink/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-ink/50 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};
