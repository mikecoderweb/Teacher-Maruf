import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useTelegram } from '../lib/useTelegram.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { TelegramIcon } from './icons.jsx';

export default function Faq() {
  const { t } = useLanguage();
  const tg = useTelegram();

  return (
    <section id="faq" className="scroll-mt-24 bg-deep py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading eyebrow={t('faq_eyebrow')} title={t('faq_title')} />

        <Reveal className="mt-12 space-y-3">
          {t('faq').map((item) => (
            <details key={item.q} className="card group !p-0 open:border-gold/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-ink sm:p-6 [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown size={20} className="shrink-0 text-gold transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink/70 sm:px-6 sm:pb-6">{item.a}</p>
            </details>
          ))}
        </Reveal>

        <div className="mt-10 text-center">
          <p className="text-ink/60">{t('faq_more')}</p>
          <a {...tg(t('topic_general'), 'faq')} className="btn-primary mt-4">
            <TelegramIcon className="h-4 w-4" /> {t('write_tg')}
          </a>
        </div>
      </div>
    </section>
  );
}
