import { Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';

// Star toggle to watch a contract/produce (demo, persisted in localStorage).
export function WatchStar({ contractId, size = 'md' }) {
  const { lang, toggleWatch, isWatched } = useApp();
  const watched = isWatched(contractId);
  const cls = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  return (
    <button
      type="button"
      aria-pressed={watched}
      aria-label={tx(watched ? STRINGS.watchlist.remove : STRINGS.watchlist.add, lang)}
      title={tx(watched ? STRINGS.watchlist.remove : STRINGS.watchlist.add, lang)}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWatch(contractId); }}
      className={`${cls} rounded-lg border flex items-center justify-center shrink-0 transition-colors ${watched ? 'bg-amber-50 border-amber-300 dark:bg-amber-950 dark:border-amber-700' : 'bg-surface-container border-outline hover:border-outline-bright'}`}
    >
      <Star className={`w-5 h-5 ${watched ? 'text-amber-500 fill-current' : 'text-on-surface-variant'}`} aria-hidden="true" />
    </button>
  );
}
