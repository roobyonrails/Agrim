import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowLeft, Lock, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';
import { HelpButton } from './HelpButton';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export function Header({ backTo, title, showBrand = true, sticky = true }) {
  const { lang, role } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const homePath = role === 'agency' ? '/agency' : role === 'trader' ? '/trader' : '/farmer';
  const nav = [
    { to: homePath, label: STRINGS.nav.home },
    { to: '/market', label: STRINGS.nav.offers },
    { to: '/trade', label: STRINGS.nav.trade },
    { to: '/prices', label: STRINGS.nav.prices },
    { to: '/deals', label: STRINGS.nav.deals },
    { to: '/help', label: STRINGS.nav.help },
  ];
  return (
    <header className={`${sticky ? 'sticky top-0 z-30' : ''} bg-surface/95 backdrop-blur border-b border-outline`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {backTo ? (
          <div className="flex items-center gap-3 min-w-0">
            <Link to={backTo} aria-label="Go back" className="min-h-[44px] min-w-[44px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright shrink-0">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Link>
            {title && <span className="font-semibold text-on-surface truncate">{tx(title, lang)}</span>}
          </div>
        ) : (
          showBrand && (
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-on-primary" aria-hidden="true" />
              </div>
              <div>
                <span className="font-bold text-lg text-on-surface block leading-none">{tx(STRINGS.brand, lang)}</span>
                <span className="text-xs text-on-surface-variant block mt-0.5">{lang === 'bn' ? 'ফিউচারস এক্সচেঞ্জ' : 'Futures Exchange'}</span>
              </div>
            </Link>
          )
        )}
        <nav className="hidden lg:flex items-center gap-1 nav-group" aria-label="Main navigation">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-btn ${isActive ? 'nav-btn-active' : ''}`}>
              {tx(n.label, lang)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <LanguageToggle compact />
          <HelpButton />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="lg:hidden min-h-[44px] min-w-[44px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline bg-surface-container px-4 py-3 flex flex-col gap-1"
        >
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container-high'
                }`
              }
            >
              {tx(n.label, lang)}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
