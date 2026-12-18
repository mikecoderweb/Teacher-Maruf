import { useEffect, useState } from 'react';
import { Phone, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useTelegram } from '../lib/useTelegram.js';
import { CONTACT } from '../data/content.js';
import { track } from '../lib/track.js';

// Fixed bottom bar on phones so the "write to the teacher" button is always one tap away.
export default function StickyCTA() {
  const { t } = useLanguage();
  const tg = useTelegram();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-canvas/95 px-3 pt-3 backdrop-blur-xl transition duration-300 lg:hidden ${
        show ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-md gap-3">
        <a {...tg(t('topic_general'), 'sticky')} className="btn-primary !min-h-[3rem] flex-1 !text-base">
          <Send size={18} aria-hidden="true" /> {t('write_tg')}
        </a>
        <a
          href={CONTACT.phoneHref}
          onClick={() => track('phone_click', { place: 'sticky' })}
          aria-label={t('sticky_call')}
          className="btn-outline !min-h-[3rem] !px-4"
        >
          <Phone size={20} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
