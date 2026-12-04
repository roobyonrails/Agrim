import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CROPS, DISTRICTS } from '../data/mockData';
import { formatNumber, tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { TickerStrip } from '../components/TickerStrip';
import { OfferCard } from '../components/OfferCard';
import { Card } from '../components/Card';

// Demo "today" for delivery-time filters (contracts deliver Mar–Apr 2027).
const DEMO_TODAY = new Date('2027-02-01T00:00:00');
function daysUntil(dateStr) {
  return Math.round((new Date(dateStr) - DEMO_TODAY) / 86400000);
}

export function Marketplace() {
  const { lang, offers, role } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [varietyFilter, setVarietyFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [maxPrice, setMaxPrice] = useState('');
  const [maxQty, setMaxQty] = useState('');
  const [deliveryWithin, setDeliveryWithin] = useState('any');
  const [sort, setSort] = useState('newest');
  const [visibleCount, setVisibleCount] = useState(12);

  const varieties = cropFilter === 'all' ? [] : (CROPS.find((c) => c.id === cropFilter)?.varieties || []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = offers.filter((o) => {
      if (cropFilter !== 'all' && o.cropId !== cropFilter) return false;
      if (varietyFilter !== 'all' && o.varietyId !== varietyFilter) return false;
      if (districtFilter !== 'all' && o.districtId !== districtFilter) return false;
      if (maxPrice !== '' && o.currentPricePerKg > Number(maxPrice)) return false;
      if (maxQty !== '' && o.quantityMaunds > Number(maxQty)) return false;
      if (deliveryWithin !== 'any' && daysUntil(o.deliveryDate) > Number(deliveryWithin)) return false;
      if (q && !(o.searchTokens.toLowerCase().includes(q))) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === 'price-low') sorted.sort((a, b) => a.currentPricePerKg - b.currentPricePerKg);
    if (sort === 'price-high') sorted.sort((a, b) => b.currentPricePerKg - a.currentPricePerKg);
    if (sort === 'delivery') sorted.sort((a, b) => daysUntil(a.deliveryDate) - daysUntil(b.deliveryDate));
    return sorted;
  }, [offers, searchQuery, cropFilter, varietyFilter, districtFilter, maxPrice, maxQty, deliveryWithin, sort]);

  const reset = () => { setSearchQuery(''); setCropFilter('all'); setVarietyFilter('all'); setDistrictFilter('all'); setMaxPrice(''); setMaxQty(''); setDeliveryWithin('any'); setSort('newest'); setVisibleCount(12); };
  const shownOffers = filtered.slice(0, visibleCount);
  const selectCls = "min-h-[48px] rounded-lg bg-surface-container border border-outline px-3 text-sm text-on-surface w-full";
  const inputCls = "min-h-[48px] rounded-lg bg-surface-container border border-outline px-3 text-sm text-on-surface w-full";

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <TickerStrip />
      <main className="max-w-6xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-5">
        <section className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.marketplace.title, lang)}</h1>
            <p className="text-on-surface-variant">{tx(STRINGS.marketplace.titleSub, lang)} • {formatNumber(filtered.length, lang)} {tx(STRINGS.marketplace.results, lang)}</p>
          </div>
          {role === 'farmer' && (
            <Link to="/create" className="min-h-[48px] px-4 rounded-lg bg-primary text-on-primary flex items-center gap-2 text-sm font-medium hover:opacity-95">
              <PlusCircle className="w-5 h-5" aria-hidden="true" />{tx(STRINGS.home.createContract, lang)}
            </Link>
          )}
        </section>

        {/* Robust search + filters — all actually filter the dummy data */}
        <section className="rounded-xl bg-surface-container border border-outline p-4 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-5 h-5 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={tx(STRINGS.marketplace.searchPlaceholder, lang)}
              className="min-h-[52px] w-full rounded-lg bg-surface border border-outline pl-11 pr-3 text-on-surface placeholder:text-on-surface-muted" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="group" aria-label="Filter by crop">
            <button type="button" aria-pressed={cropFilter === 'all'} onClick={() => { setCropFilter('all'); setVarietyFilter('all'); }}
              className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropFilter === 'all' ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>{tx(STRINGS.common.all, lang)}</button>
            {CROPS.map((crop) => (
              <button key={crop.id} type="button" aria-pressed={cropFilter === crop.id} onClick={() => { setCropFilter(crop.id); setVarietyFilter('all'); }}
                className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropFilter === crop.id ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>
                {lang === 'bn' ? crop.nameBn : crop.nameEn}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.marketplace.filterVariety, lang)}
              <select value={varietyFilter} onChange={(e) => setVarietyFilter(e.target.value)} disabled={cropFilter === 'all'} className={selectCls}>
                <option value="all">{tx(STRINGS.common.all, lang)}</option>
                {varieties.map((v) => <option key={v.id} value={v.id}>{lang === 'bn' ? v.bn : v.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.marketplace.filterDistrict, lang)}
              <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} className={selectCls}>
                <option value="all">{tx(STRINGS.common.all, lang)}</option>
                {DISTRICTS.map((d) => <option key={d.id} value={d.id}>{lang === 'bn' ? d.bn : d.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.marketplace.filterMaxPrice, lang)}
              <input type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="৳/kg" className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.marketplace.filterMaxQty, lang)}
              <input type="number" min="0" value={maxQty} onChange={(e) => setMaxQty(e.target.value)} placeholder={lang === 'bn' ? 'মণ' : 'maunds'} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.marketplace.filterDelivery, lang)}
              <select value={deliveryWithin} onChange={(e) => setDeliveryWithin(e.target.value)} className={selectCls}>
                <option value="any">{tx(STRINGS.marketplace.anyTime, lang)}</option>
                <option value="45">≤ 45 {tx(STRINGS.marketplace.days, lang)}</option>
                <option value="60">≤ 60 {tx(STRINGS.marketplace.days, lang)}</option>
                <option value="90">≤ 90 {tx(STRINGS.marketplace.days, lang)}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.marketplace.sort, lang)}
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectCls}>
                <option value="newest">{tx(STRINGS.marketplace.sortNewest, lang)}</option>
                <option value="price-low">{tx(STRINGS.marketplace.sortPriceLow, lang)}</option>
                <option value="price-high">{tx(STRINGS.marketplace.sortPriceHigh, lang)}</option>
                <option value="delivery">{tx(STRINGS.marketplace.sortDelivery, lang)}</option>
              </select>
            </label>
          </div>
          <button type="button" onClick={reset} className="self-start text-sm font-medium text-primary underline">{tx(STRINGS.common.reset, lang)}</button>
        </section>

        {/* Group Order — COMMENTED OUT: only one account can buy a contract.
        <section>…group order card…</section>
        */}

        <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-3" aria-label="Available offers">
          {filtered.length > 0 ? shownOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />) : (
            <Card className="md:col-span-2 lg:col-span-3 flex flex-col items-center text-center gap-3 py-10">
              <p className="font-semibold text-on-surface">{tx(STRINGS.marketplace.emptyTitle, lang)}</p>
              <p className="text-sm text-on-surface-variant">{tx(STRINGS.common.noResultsSub, lang)}</p>
              <button type="button" onClick={reset} className="min-h-[48px] px-5 rounded-lg bg-primary text-on-primary font-medium">{tx(STRINGS.common.reset, lang)}</button>
            </Card>
          )}
        </section>

        {filtered.length > visibleCount && (
          <div className="flex flex-col items-center gap-2">
            <button type="button" onClick={() => setVisibleCount((v) => v + 12)} className="min-h-[52px] px-6 rounded-lg bg-primary text-on-primary font-medium hover:opacity-95">
              {tx(STRINGS.marketplace.showMore, lang)}
            </button>
            <p className="text-sm text-on-surface-variant">{tx(STRINGS.marketplace.showing, lang)} {formatNumber(visibleCount, lang)} {tx(STRINGS.marketplace.of, lang)} {formatNumber(filtered.length, lang)}</p>
          </div>
        )}

        {/* Direct crop-to-crop barter diagram — COMMENTED OUT for now.
        <section>…swap banner…</section>
        */}
      </main>
    </div>
  );
}
