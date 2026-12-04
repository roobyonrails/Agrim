import { BadgeCheck, CheckCircle2, Clock, Lock, ShieldCheck, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';

const MAP = {
  locked: { Icon: Lock, key: 'locked', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950 dark:border-emerald-800' },
  held: { Icon: Lock, key: 'held', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950 dark:border-emerald-800' },
  available: { Icon: BadgeCheck, key: 'available', cls: 'text-sky-700 bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950 dark:border-sky-800' },
  pending: { Icon: Clock, key: 'pending', cls: 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950 dark:border-amber-800' },
  'awaiting-protection': { Icon: ShieldCheck, key: 'awaitingProtection', cls: 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950 dark:border-amber-800' },
  on_way: { Icon: Truck, key: 'onWay', cls: 'text-sky-700 bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950 dark:border-sky-800' },
  paid: { Icon: CheckCircle2, key: 'paid', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950 dark:border-emerald-800' },
  completed: { Icon: CheckCircle2, key: 'completed', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950 dark:border-emerald-800' },
  verified: { Icon: BadgeCheck, key: null, cls: 'text-sky-700 bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950 dark:border-sky-800' },
};

export function StatusLabel({ status = 'locked', className = '' }) {
  const { lang } = useApp();
  const cfg = MAP[status] || MAP.locked;
  const { Icon } = cfg;
  const label = cfg.key ? tx(STRINGS.status[cfg.key], lang) : (lang === 'bn' ? 'যাচাইকৃত' : 'Verified');
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium shrink-0 whitespace-nowrap ${cfg.cls} ${className}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
