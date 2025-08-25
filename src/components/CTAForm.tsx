import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Icon } from './Icon';
import { Send, CheckCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  website: string;
  hasWebsite: boolean;
  listingCount: string;
  selectedTheme: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  [key: string]: string;
}

export const CTAForm: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    website: '',
    hasWebsite: false,
    listingCount: '',
    selectedTheme: '',
    message: '',
    consent: false
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "Rentera ile ne kadar sürede site hazır olur?",
      answer: "Ortalama 3-5 iş günü içerisinde siteniz tamamen hazır olur. Özel istekleriniz varsa bu süre uzayabilir."
    },
    {
      question: "Hosting ve domain ücretleri dahil mi?",
      answer: "Evet, yıllık lisans ücretine hosting, domain ve tüm entegrasyonlar dahildir."
    },
    {
      question: "Sitenizi kendimiz yönetebilir miyiz?",
      answer: "Evet, size özel yönetim paneli ile sitenizi kolayca yönetebilirsiniz."
    },
    {
      question: "SEO optimizasyonu yapılıyor mu?",
      answer: "Evet, tüm sitelerimiz SEO uyumlu olarak hazırlanır ve arama motorlarında üst sıralarda yer alır."
    },
    {
      question: "Teknik destek sağlıyor musunuz?",
      answer: "7/24 teknik destek hizmeti sunuyoruz. Herhangi bir sorununuzda anında yardımcı oluyoruz."
    }
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Ad Soyad gereklidir';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-posta gereklidir';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Geçerli bir e-posta adresi giriniz';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon gereklidir';
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'İşletme adı gereklidir';
    }

    if (!formData.listingCount) {
      newErrors.listingCount = 'İlan sayısı seçiniz';
    }

    if (!formData.selectedTheme) {
      newErrors.selectedTheme = 'Tema seçiniz';
    }

    if (!formData.consent) {
      newErrors.consent = 'Onay gereklidir';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        businessName: '',
        website: '',
        hasWebsite: false,
        listingCount: '',
        selectedTheme: '',
        message: '',
        consent: false
      });
    }, 3000);
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <section id="form" className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-white rounded-2xl border border-purple-200 shadow-lg"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Icon icon={CheckCircle} size={32} className="text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-green-800 mb-2">
              Form Başarıyla Gönderildi!
            </h3>
            <p className="text-green-700">
              En kısa sürede sizinle iletişime geçeceğiz.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="form" className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-900 mb-6">
            Rentera ile Hemen Başlayın
          </h2>
          <p className="text-xl text-purple-700 max-w-3xl mx-auto">
            Formu doldurun ve size özel demo talebinizi oluşturalım.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 border border-purple-200 shadow-lg"
          >
            <h3 className="text-2xl font-semibold text-purple-900 mb-6">
              Demo Talep Formu
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-purple-900 mb-2">
                    Ad Soyad *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus-ring transition-colors duration-200 ${
                      errors.fullName 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-purple-200 focus:border-purple-500'
                    }`}
                    placeholder="Adınız ve soyadınız"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-purple-900 mb-2">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus-ring transition-colors duration-200 ${
                      errors.email 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-purple-200 focus:border-purple-500'
                    }`}
                    placeholder="ornek@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-purple-900 mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus-ring transition-colors duration-200 ${
                      errors.phone 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-purple-200 focus:border-purple-500'
                    }`}
                    placeholder="+90 5XX XXX XX XX"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Business Name */}
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-purple-900 mb-2">
                    İşletme Adı *
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus-ring transition-colors duration-200 ${
                      errors.businessName 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-purple-200 focus:border-purple-500'
                    }`}
                    placeholder="İşletmenizin adı"
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.businessName}
                    </p>
                  )}
                </div>

                {/* Website */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="website" className="text-sm font-medium text-purple-900">
                      Mevcut Web Adresi
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="hasWebsite"
                        checked={formData.hasWebsite}
                        onChange={(e) => {
                          handleInputChange('hasWebsite', e.target.checked);
                          if (!e.target.checked) {
                            handleInputChange('website', '');
                          }
                        }}
                        className="w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500 focus-ring"
                      />
                      <label htmlFor="hasWebsite" className="text-sm text-purple-700">
                        Varsa
                      </label>
                    </div>
                  </div>
                  {formData.hasWebsite ? (
                    <input
                      type="url"
                      id="website"
                      value={formData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 focus-ring transition-colors duration-200"
                      placeholder="https://www.ornek.com"
                    />
                  ) : (
                    <input
                      type="text"
                      id="website"
                      value={formData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 focus-ring transition-colors duration-200"
                      placeholder="Talep ettiğiniz alan adı"
                    />
                  )}
                </div>

                {/* Listing Count */}
                <div>
                  <label htmlFor="listingCount" className="block text-sm font-medium text-purple-900 mb-2">
                    İlan Sayısı *
                  </label>
                  <select
                    id="listingCount"
                    value={formData.listingCount}
                    onChange={(e) => handleInputChange('listingCount', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus-ring transition-colors duration-200 ${
                      errors.listingCount 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-purple-200 focus:border-purple-500'
                    }`}
                  >
                    <option value="">Seçiniz</option>
                    <option value="1">1 İlan</option>
                    <option value="2-5">2-5 İlan</option>
                    <option value="6-10">6-10 İlan</option>
                    <option value="10+">10+ İlan</option>
                  </select>
                  {errors.listingCount && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.listingCount}
                    </p>
                  )}
                </div>

                {/* Selected Theme */}
                <div className="md:col-span-2">
                  <label htmlFor="selectedTheme" className="block text-sm font-medium text-purple-900 mb-2">
                    Seçilen Tema *
                  </label>
                  <select
                    id="selectedTheme"
                    value={formData.selectedTheme}
                    onChange={(e) => handleInputChange('selectedTheme', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus-ring transition-colors duration-200 ${
                      errors.selectedTheme 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-purple-200 focus:border-purple-500'
                    }`}
                  >
                    <option value="">Seçiniz</option>
                    <option value="breeze">Breeze (Mavi)</option>
                    <option value="sage">Sage (Yeşil)</option>
                    <option value="lavender">Lavender (Mor)</option>
                  </select>
                  {errors.selectedTheme && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.selectedTheme}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-purple-900 mb-2">
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 focus-ring transition-colors duration-200 resize-none"
                  placeholder="Ek bilgiler veya özel istekleriniz..."
                />
              </div>

              {/* Consent */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  checked={formData.consent}
                  onChange={(e) => handleInputChange('consent', e.target.checked)}
                  className="mt-1 w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500 focus-ring"
                />
                <div className="flex-1">
                  <label htmlFor="consent" className="text-sm text-purple-700 leading-relaxed">
                    Formu göndererek iletişim ve tanıtım amaçlı tarafımla iletişime geçilmesini onaylıyorum.
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <Icon icon={AlertCircle} size={14} />
                      {errors.consent}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold rounded-xl transition-colors duration-200 focus-ring disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Gönderiliyor...
                    </>
                  ) : (
                    <>
                      <Icon icon={Send} size={20} />
                      Talebi Gönder
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-2xl p-8 border border-purple-200 shadow-lg"
          >
            <h3 className="text-2xl font-semibold text-purple-900 mb-6">
              Sıkça Sorulan Sorular
            </h3>
            <p className="text-purple-700 mb-8">
              Rentera hakkında merak edilen sorular ve cevapları
            </p>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="bg-purple-50 rounded-xl border border-purple-100 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-purple-100 transition-colors duration-200"
                  >
                    <span className="font-semibold text-purple-900">{faq.question}</span>
                    <Icon 
                      icon={openFAQ === index ? ChevronUp : ChevronDown} 
                      size={20} 
                      className="text-purple-600 flex-shrink-0" 
                    />
                  </button>
                  {openFAQ === index && (
                    <div className="px-6 pb-4">
                      <p className="text-purple-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
