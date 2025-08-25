import { Icon } from './Icon';
import { Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const footerLinks = {
  urun: [
    { name: 'Özellikler', href: '#ozellikler' },
    { name: 'Temalar', href: '#temalar' },
    { name: 'Fiyatlandırma', href: '#fiyatlandirma' },
    { name: 'Entegrasyonlar', href: '#entegrasyonlar' }
  ],
  kaynaklar: [
    { name: 'SSS', href: '#' },
    { name: 'Dokümantasyon', href: '#' },
    { name: 'API Referansı', href: '#' },
    { name: 'Geliştirici Portalı', href: '#' }
  ],
  iletisim: [
    { name: 'info@rentera.com', href: 'mailto:info@rentera.com', icon: Mail },
    { name: '+90 212 XXX XX XX', href: 'tel:+90212XXXXXXX', icon: Phone }
  ],
  sosyal: [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'LinkedIn', href: '#', icon: Linkedin }
  ]
};

export const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">Rentera</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Villa ve apartman sahipleri için modern, hızlı ve entegre web sitesi çözümleri.
            </p>
            <div className="flex space-x-4">
              {footerLinks.sosyal.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 bg-gray-800 hover:bg-primary-600 rounded-lg transition-colors duration-200 focus-ring"
                  aria-label={social.name}
                >
                  <Icon icon={social.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Ürün */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Ürün</h4>
            <ul className="space-y-2">
              {footerLinks.urun.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kaynaklar */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kaynaklar</h4>
            <ul className="space-y-2">
              {footerLinks.kaynaklar.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="text-lg font-semibold mb-4">İletişim</h4>
            <ul className="space-y-2">
              {footerLinks.iletisim.map((contact) => (
                <li key={contact.name}>
                  <a
                    href={contact.href}
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    <Icon icon={contact.icon} size={16} />
                    {contact.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © {new Date().getFullYear()} Rentera. Tüm hakları saklıdır.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-200">
                Gizlilik Politikası
              </a>
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-200">
                Kullanım Şartları
              </a>
              <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-200">
                Çerez Politikası
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Support Button */}
      <a
        href="mailto:support@rentera.com"
        className="fixed bottom-6 right-6 p-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus-ring z-50"
        aria-label="Destek için e-posta gönder"
      >
        <Icon icon={Mail} size={24} />
      </a>
    </footer>
  );
};
