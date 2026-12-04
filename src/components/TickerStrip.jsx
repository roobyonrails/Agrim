import { CROPS, PRICE_SERIES } from '../data/mockData';
import { formatCurrency, pct } from '../i18n/strings';
import { useApp } from '../context/AppContext';

// Stock-exchange style scrolling ticker strip.
export function TickerStrip() {
  const { lang } = useApp();
  const items = CROPS.map((crop) => {
    const v = crop.varieties[0];
    const series = PRICE_SERIES[`${crop.id}:${v.id}`];
    const last = series[series.length - 1].price;
    const weekAgo = series[series.length - 8].price;
    const chg = ((last - weekAgo) / weekAgo) * 100;
    return { label: lang === 'bn' ? `${crop.nameBn} ${v.bn}` : `${crop.nameEn} ${v.en}`, price: last, chg };
  });
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-outline bg-surface-container py-1.5" aria-label="Market ticker">
      <div className="ticker-track">
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-1.5 px-4 text-xs font-medium whitespace-nowrap">
            <span className="text-on-surface">{it.label}</span>
            <span className="text-on-surface-variant tabular-nums">{formatCurrency(it.price, lang)}/kg</span>
            <span className={it.chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
              {it.chg >= 0 ? '▲' : '▼'} {pct(it.chg, lang)}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
