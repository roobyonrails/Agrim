import { Type } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';

// Visible Bangla-font switcher. Only shown when Bangla is selected —
// the same switch is also available as Ctrl+Alt+J.
export function FontToggle() {
  const { lang, banglaFont, toggleBanglaFont } = useApp();
  if (lang !== 'bn') return null;
  const current = banglaFont === 'hind' ? tx(STRINGS.banglaFont.hind, lang) : tx(STRINGS.banglaFont.noto, lang);
  return (
    <button
      type="button"
      onClick={toggleBanglaFont}
      title={`${tx(STRINGS.banglaFont.toggle, lang)} — ${tx(STRINGS.banglaFont.hint, lang)}`}
      aria-label={`${tx(STRINGS.banglaFont.toggle, lang)}: ${current}. ${tx(STRINGS.banglaFont.hint, lang)}`}
      className="min-h-[40px] min-w-[40px] px-2 rounded-full bg-surface-container border border-outline flex items-center justify-center gap-1 text-on-surface hover:border-outline-bright shrink-0"
    >
      <Type className="w-4 h-4" aria-hidden="true" />
      <span className="text-sm font-bold leading-none" aria-hidden="true">অ</span>
      <span className="text-[11px] font-medium text-on-surface-variant hidden sm:inline">
        {banglaFont === 'hind' ? 'Hind' : 'Noto'}
      </span>
    </button>
  );
}
