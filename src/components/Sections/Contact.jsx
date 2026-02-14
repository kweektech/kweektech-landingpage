import React from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../UI/Icon';

const Contact = () => {
  const { t } = useTranslation();
  return (
    <section id="contact" className="py-24 md:py-32 px-6 relative overflow-visible bg-[#00001C]/50">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#00001C] rounded-full blur-[100px] animate-float"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent -z-10"></div>
      
      <div className="max-w-6xl mx-auto glass-panel rounded-3xl p-8 md:p-12 border border-white/10 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info Side */}
            <div className="flex flex-col justify-center">
                <div className="mb-8">
                    <h2 className="text-4xl md:text-5xl font-oswald font-bold mb-4 text-white">{t('contact.title')}</h2>
                    <p className="text-gray-400 font-serif text-lg leading-relaxed">
                        {t('contact.subtitle')}
                    </p>
                </div>

                <div className="space-y-8">
                    <div className="flex items-start gap-4 group">
                        <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                            <Icon name="mail" className="w-6 h-6 text-blue-400" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-white font-medium mb-1">{t('contact.email')}</h3>
                            <a href="mailto:kweektechcontact@gmail.com" className="text-gray-400 hover:text-white transition-colors break-all">
                                kweektechcontact@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                        <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
                            <Icon name="phone" className="w-6 h-6 text-purple-400" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-white font-medium mb-1">{t('contact.phone')}</h3>
                            <div className="flex flex-col gap-1">
                                <a href="tel:+21629072208" className="text-gray-400 hover:text-white transition-colors break-words">
                                    +216 29072208
                                </a>
                                <a href="tel:+21658805779" className="text-gray-400 hover:text-white transition-colors break-words">
                                    +216 58805779
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                        <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 group-hover:bg-pink-500/20 transition-colors">
                            <Icon name="mapPin" className="w-6 h-6 text-pink-400" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-white font-medium mb-1">{t('contact.address')}</h3>
                            <p className="text-gray-400 break-words">
                                {t('contact.addressValue')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/5">
                <form className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 ml-1">{t('contact.form.name')}</label>
                            <input
                                type="text"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                placeholder={t('contact.form.namePlaceholder')}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 ml-1">{t('contact.form.email')}</label>
                            <input
                                type="email"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                placeholder={t('contact.form.emailPlaceholder')}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 ml-1">{t('contact.form.message')}</label>
                            <textarea
                                rows="4"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                placeholder={t('contact.form.messagePlaceholder')}
                            ></textarea>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-bold tracking-wide hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all transform hover:scale-[1.01]"
                    >
                        {t('contact.form.submit')}
                    </button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
