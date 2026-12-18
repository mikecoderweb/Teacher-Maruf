import { useLanguage } from '../i18n/LanguageContext.jsx';
import { CONTACT } from '../data/content.js';
import { track } from './track.js';

// Returns tg(topic, place) -> props for an <a>. The Telegram chat opens with a ready message
// ("I want info about <topic>"), so the visitor only has to press Send.
export function useTelegram() {
  const { t } = useLanguage();
  return (topic, place = '') => ({
    href: `${CONTACT.telegramUrl}?text=${encodeURIComponent(t('tg_msg', topic))}`,
    target: '_blank',
    rel: 'noopener noreferrer',
    onClick: () => track('telegram_click', { topic, place }),
  });
}
