import { Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useTelegram } from '../lib/useTelegram.js';
import Reveal from './Reveal.jsx';

// Full-width call to action placed after proof / offers. `variant` picks the copy: 1 or 2.
export default function CtaBand({ variant = 1, place }) {
  const { t } = useLanguage();
  const tg = useTelegram();

  return (
    <section className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-panel px-6 py-10 text-center sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
            <h2 className="relative text-2xl font-extrabold text-ink sm:text-4xl">{t(`cta${variant}_title`)}</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-ink/70 sm:text-lg">{t(`cta${variant}_text`)}</p>
            <a {...tg(t('topic_general'), place)} className="btn-primary relative mt-8 !min-h-[3.25rem] !px-8 !text-base">
              <Send size={18} aria-hidden="true" /> {t('write_tg')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
