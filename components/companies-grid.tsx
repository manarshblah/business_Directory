import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, Phone, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Company } from '@/lib/data';

interface CompaniesGridProps {
  companies: Company[];
}

export function CompaniesGrid({ companies }: CompaniesGridProps) {
  if (companies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">لا توجد شركات لعرضها</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {companies.map((company) => (
        <Link
          key={company.slug}
          href={`/${company.country}/city/${company.city}/company/${company.slug}`}
          className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
        >
          <div className="relative h-48 overflow-hidden">
            <Image
              src={company.image}
              alt={company.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 right-4">
              <div className="flex items-center space-x-1 space-x-reverse bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium text-gray-900">{company.rating}</span>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-green dark:group-hover:text-brand-green transition-colors line-clamp-1">
              {company.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 text-sm">
              {company.description}
            </p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 space-x-reverse text-gray-500 dark:text-gray-400">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{company.city}</span>
              </div>
              {company.phone && (
                <div className="flex items-center space-x-2 space-x-reverse text-gray-500 dark:text-gray-400">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">{company.phone}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {company.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {company.reviewsCount} تقييم
              </span>
              <div className="flex items-center space-x-1 space-x-reverse text-brand-orange dark:text-brand-orange">
                <Globe className="h-4 w-4" />
                <span className="text-sm font-medium">عرض التفاصيل</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}