import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function HomeHero() {
  return (
    <section className="bg-gradient-to-br from-brand-green via-brand-yellow to-brand-orange text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          مربعات
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
          اكتشف أفضل الشركات والخدمات في جميع أنحاء العالم العربي. ابحث، اعثر، واتصل بسهولة.
        </p>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-2 flex items-center shadow-2xl">
            <div className="flex-1">
              <input
                type="text"
                placeholder="ابحث عن شركة، خدمة، أو مدينة..."
                className="w-full px-6 py-4 text-gray-800 bg-transparent outline-none text-lg"
              />
            </div>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl">
              <Search className="h-5 w-5 ml-2" />
              بحث
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
            <span className="text-2xl font-bold">1,200+</span>
            <p className="text-white/90">شركة</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
            <span className="text-2xl font-bold">50+</span>
            <p className="text-white/90">مدينة</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
            <span className="text-2xl font-bold">10+</span>
            <p className="text-white/90">دولة</p>
          </div>
        </div>
      </div>
    </section>
  );
}