import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, HelpCircle, Lock, Mail, Phone, ShieldCheck, ShoppingBag, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';
import { LanguageToggle } from '../components/LanguageToggle';
import { ThemeToggle } from '../components/ThemeToggle';
import { TickerStrip } from '../components/TickerStrip';

export function Welcome() {
  const { lang, setRole } = useApp();
  const navigate = useNavigate();
  const handleSelectRole = (chosenRole, path) => { setRole(chosenRole); navigate(path); };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="max-w-md mx-auto w-full flex items-center justify-between gap-3 px-5 py-5">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-on-primary" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-xl text-on-surface block leading-none">{tx(STRINGS.brand, lang)}</span>
            <span className="text-xs text-on-surface-variant block mt-0.5">{lang === 'bn' ? 'ফিউচারস এক্সচেঞ্জ' : 'Futures Exchange'}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </header>

      <TickerStrip />

      <main className="flex-1 max-w-md mx-auto w-full flex flex-col gap-6 px-5 py-6">
        <section className="flex flex-col gap-3">
          <h1 className="leading-tight">
            <span className="block text-lg font-medium text-on-surface-variant">{tx(STRINGS.taglineLead, lang)}</span>
            <span className="block text-[34px] sm:text-4xl font-bold text-primary leading-tight">{tx(STRINGS.taglineMain, lang)}</span>
            <span className="block text-[28px] sm:text-3xl font-light text-on-surface leading-tight">{tx(STRINGS.taglineTail, lang)}</span>
          </h1>
          <span className="h-1 w-16 rounded-full bg-primary/80" aria-hidden="true" />
          <p className="text-sm text-on-surface-variant">{tx(STRINGS.taglineSub, lang)}</p>
        </section>

        <section className="flex flex-col gap-3" aria-label="Choose your role">
          <p className="font-medium text-on-surface-variant">{tx(STRINGS.welcome.choosePrompt, lang)}</p>
          <button type="button" onClick={() => handleSelectRole('farmer', '/farmer')}
            className="min-h-[96px] w-full text-left rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between gap-3 hover:border-outline-bright transition-colors">
            <span className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center shrink-0"><Sprout className="w-6 h-6 text-on-primary" aria-hidden="true" /></span>
              <span>
                <span className="font-bold text-lg text-on-surface block">{tx(STRINGS.welcome.farmer, lang)}</span>
                <span className="text-sm text-on-surface-variant block">{tx(STRINGS.welcome.farmerSub, lang)}</span>
              </span>
            </span>
            <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => handleSelectRole('trader', '/trader')}
            className="min-h-[96px] w-full text-left rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between gap-3 hover:border-outline-bright transition-colors">
            <span className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0"><ShoppingBag className="w-6 h-6 text-on-surface" aria-hidden="true" /></span>
              <span>
                <span className="font-bold text-lg text-on-surface block">{tx(STRINGS.welcome.trader, lang)}</span>
                <span className="text-sm text-on-surface-variant block">{tx(STRINGS.welcome.traderSub, lang)}</span>
              </span>
            </span>
            <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
          </button>
        </section>

        <section className="rounded-xl bg-surface-container border border-outline p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-on-surface-variant">{tx(STRINGS.welcome.insuranceNote, lang)}</p>
        </section>

        <section className="grid grid-cols-3 gap-2">
          <a href="tel:16200" className="min-h-[56px] rounded-lg bg-surface-container border border-outline flex flex-col items-center justify-center gap-0.5 text-on-surface hover:border-outline-bright">
            <Phone className="w-5 h-5" aria-hidden="true" /><span className="text-xs font-medium">{tx(STRINGS.help.callShort, lang)}</span>
          </a>
          <a href={`mailto:${STRINGS.supportEmail}`} className="min-h-[56px] rounded-lg bg-surface-container border border-outline flex flex-col items-center justify-center gap-0.5 text-on-surface hover:border-outline-bright">
            <Mail className="w-5 h-5" aria-hidden="true" /><span className="text-xs font-medium">{tx(STRINGS.help.emailShort, lang)}</span>
          </a>
          <Link to="/help" className="min-h-[56px] rounded-lg bg-surface-container border border-outline flex flex-col items-center justify-center gap-0.5 text-on-surface hover:border-outline-bright">
            <HelpCircle className="w-5 h-5" aria-hidden="true" /><span className="text-xs font-medium">{tx(STRINGS.help.faqShort, lang)}</span>
          </Link>
        </section>
      </main>

      <footer className="max-w-md mx-auto w-full px-5 pb-6 pt-2 flex flex-col items-center gap-3">
        {/* Protection-agency entry: bigger and easy to find, at the BOTTOM,
            muted/secondary — clearly quieter than the Farmer / Trader buttons. */}
        <button type="button" onClick={() => { setRole('agency'); navigate('/agency'); }}
          className="w-full min-h-[64px] rounded-xl bg-surface-container border border-outline px-4 py-3 flex items-center justify-between gap-3 shadow-sm hover:border-outline-bright">
          <span className="flex items-center gap-3 text-left">
            <span className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />
            </span>
            <span>
              <span className="font-semibold text-base text-on-surface block">{tx(STRINGS.welcome.agencyLink, lang)}</span>
              <span className="text-xs text-on-surface-variant block">{tx(STRINGS.welcome.agencyLinkSub, lang)}</span>
            </span>
          </span>
          <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
        </button>
        <p className="text-xs text-on-surface-muted">{tx(STRINGS.welcome.demoNote, lang)}</p>
      </footer>
    </div>
  );
}
