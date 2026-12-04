import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { useApp } from '../context/AppContext';

// Crop Swap — COMMENTED OUT for now (route kept, not linked anywhere).
// The swap functionality is disabled for this demo; only one account can buy a contract.
export function Swap() {
  const { lang } = useApp();
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header backTo="/farmer" title={{ bn: 'ফসল বিনিময়', en: 'Crop Swap' }} />
      <main className="max-w-2xl mx-auto px-4 pt-10 pb-28">
        <Card>
          <p className="text-on-surface-variant text-center">
            {lang === 'bn'
              ? 'ফসল বিনিময় (বার্টার) আপাতত বন্ধ আছে — ডেমোতে এটি দেখানো হচ্ছে না।'
              : 'Crop swap (barter) is currently disabled — it is not shown in this demo.'}
          </p>
        </Card>
      </main>
    </div>
  );
}
