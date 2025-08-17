import Link from 'next/link';
import Image from 'next/image';
import { companies } from '@/lib/data';
import { Star, MapPin, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function FeaturedCompanies() {
  const featuredCompanies = companies.slice(0, 6);

  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          شركات مميزة
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          اكتشف أفضل الشركات الموصى بها من قبل المستخدمين
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredCompanies.map((company) => (
          <Link
            key={company.slug}
            href={`/${company.country}/city/${company.city}/company/${company.slug}`}
            className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={company.image}
                alt={company.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 right-4">
                <Badge className="bg-green-500 hover:bg-green-600 text-white">
                  مميز
                </Badge>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                {company.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {company.description}
              </p>
              
              <div className="flex items-center space-x-2 space-x-reverse mb-3">
                <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {company.city}، {company.country}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 space-x-reverse">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {company.rating}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({company.reviewsCount})
                  </span>
                </div>
                
                <div className="flex items-center space-x-1 space-x-reverse">
                  <Tag className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {company.tags[0]}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/companies"
          className="inline-flex items-center px-8 py-4 bg-brand-green hover:bg-green-600 text-white font-medium rounded-xl transition-colors shadow-lg hover:shadow-xl"
        >
          عرض جميع الشركات
        </Link>
      </div>
    </section>
  );
}