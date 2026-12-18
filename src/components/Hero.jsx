import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen, ClipboardCheck, GraduationCap, Mic, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useTelegram } from '../lib/useTelegram.js';
import { COURSES, PAYMENT, PROFILE } from '../data/content.js';
import TeacherPhoto from './TeacherPhoto.jsx';

const EASE = [0.22, 1, 0.36, 1];
const fmt = (v) => v.toLocaleString('de-DE');

export default function Hero() {
  const { t } = useLanguage();
  const tg = useTelegram();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 700], [0, -70]);
  const words = t('hero_title').split(' ');
  const minPrice = Math.min(...COURSES.map((c) => c.price));

  const proof = [
    { value: PROFILE.speakingBand, label: t('proof_1') },
    { value: PROFILE.multilevel, label: t('proof_2') },
    { value: '7.0–8.5', label: t('proof_3') },
    { value: t('proof_years'), label: t('proof_4') },
  ];

  const picks = [
    { href: '#courses', icon: Mic, title: t('pick_course'), sub: t('pick_course_sub', fmt(minPrice)) },
    { href: '#books', icon: BookOpen, title: t('pick_book'), sub: `${fmt(PAYMENT.bookPrice)} ${t('sum')}` },
    { href: '#mock', icon: ClipboardCheck, title: t('pick_mock'), sub: `${fmt(PAYMENT.mockPrice)} ${t('sum')}` },
    { href: '#registration', icon: GraduationCap, title: t('pick_ielts'), sub: t('pick_ielts_sub') },
  ];

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] animate-float rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="text-center lg:text-left">
          <h1
            aria-label={t('hero_title')}
            className="text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-6xl lg:text-[3.4rem] xl:text-6xl"
          >
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: EASE }}
                className={`mr-[0.28em] inline-block ${i >= words.length - 2 ? 'text-gradient' : ''}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg lg:mx-0"
          >
            {t('hero_sub')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a {...tg(t('topic_general'), 'hero')} className="btn-primary !min-h-[3.25rem] !px-7 !text-base">
              <Send size={18} aria-hidden="true" /> {t('hero_cta')}
            </a>
            <a href="#courses" className="btn-outline !min-h-[3.25rem]">
              {t('hero_cta2')} <ArrowRight size={18} aria-hidden="true" />
            </a>
          </motion.div>
          <p className="mt-3 text-sm text-ink/50">{t('hero_free')}</p>
        </div>

        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
          className="relative mx-auto w-full max-w-[260px] sm:max-w-md lg:max-w-[420px]"
        >
          <div className="absolute -inset-5 rounded-full border border-gold/40" aria-hidden="true" />
          <div className="absolute -inset-2.5 animate-spin-slow rounded-full border border-dashed border-accent/20" aria-hidden="true" />
          <TeacherPhoto className="aspect-square w-full rounded-full shadow-2xl" />
          <div className="absolute -bottom-3 -left-2 rounded-2xl border border-ink/5 bg-panel px-4 py-3 shadow-xl sm:-bottom-2 sm:-left-8 sm:px-5 sm:py-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">{t('hero_card_exp')}</p>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 lg:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="flex flex-col bg-panel px-4 py-5 text-center sm:py-6">
              <dt className="order-2 mt-1 text-xs leading-snug text-ink/60 sm:text-sm">{item.label}</dt>
              <dd className="text-2xl font-extrabold text-gradient sm:text-3xl">{item.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-center text-xl font-bold text-ink sm:text-2xl">{t('pick_title')}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {picks.map(({ href, icon: Icon, title, sub }) => (
            <li key={href}>
              <a href={href} className="card group flex h-full flex-col items-start gap-3 !p-4 hover:border-gold/50 sm:!p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-canvas">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span className="text-base font-bold text-ink sm:text-lg">{title}</span>
                <span className="text-xs text-ink/60 sm:text-sm">{sub}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
