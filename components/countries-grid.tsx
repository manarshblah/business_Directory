import Link from 'next/link';
import Image from 'next/image';
import { countries } from '@/lib/data';
import { Building2, MapPin } from 'lucide-react';

export function CountriesGrid() {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          استكشف الدول
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          اختر دولتك واكتشف أفضل الشركات والخدمات
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {countries.map((country) => (
          <Link
            key={country.code}
            href={`/${country.code}`}
            className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={country.image}
                alt={country.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4">
                <span className="text-4xl">{country.flag}</span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-green dark:group-hover:text-brand-green transition-colors">
                {country.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {country.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 space-x-reverse text-gray-500 dark:text-gray-400">
                  <Building2 className="h-4 w-4" />
                  <span className="text-sm">{country.companiesCount} شركة</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse text-brand-orange dark:text-brand-orange">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-medium">استكشف</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}