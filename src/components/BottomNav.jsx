import { NavLink, useLocation } from 'react-router-dom';
import { ArrowLeftRight, Handshake, HelpCircle, Home, LineChart, ShieldCheck, Store } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';

export function BottomNav() {
  const { lang, role } = useApp();
  const { pathname } = useLocation();
  const homePath = role === 'agency' ? '/agency' : role === 'trader' ? '/trader' : '/farmer';
  const tabs = role === 'agency'
    ? [
        { to: '/agency', icon: ShieldCheck, label: STRINGS.nav.agency },
        { to: '/prices', icon: LineChart, label: STRINGS.nav.prices },
        { to: '/deals', icon: Handshake, label: STRINGS.nav.deals },
        { to: '/help', icon: HelpCircle, label: STRINGS.nav.help },
      ]
    : [
        { to: homePath, icon: Home, label: STRINGS.nav.home },
        { to: '/market', icon: Store, label: STRINGS.nav.offers },
        { to: '/trade', icon: ArrowLeftRight, label: STRINGS.nav.trade },
        { to: '/prices', icon: LineChart, label: STRINGS.nav.prices },
        { to: '/deals', icon: Handshake, label: STRINGS.nav.deals },
        { to: '/help', icon: HelpCircle, label: STRINGS.nav.help },
      ];
  const active = (to) => pathname === to || (to === homePath && pathname === homePath);
  return (
    <nav aria-label="Primary navigation" className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container border-t border-outline lg:hidden">
      <div className="max-w-3xl mx-auto grid gap-1 px-2 py-1.5" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0,1fr))` }}>
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} aria-current={active(to) ? 'page' : undefined} className="nav-tab">
            <Icon className="w-5 h-5" strokeWidth={active(to) ? 2.4 : 1.9} aria-hidden="true" />
            <span className="px-0.5 truncate w-full text-center text-[10px] leading-tight">{tx(label, lang)}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
