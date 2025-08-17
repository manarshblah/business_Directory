import { MapPin, Phone, Mail, Globe, Building2, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Company } from '@/lib/data';

interface CompanyInfoProps {
  company: Company;
}

export function CompanyInfo({ company }: CompanyInfoProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">معلومات الشركة</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          {company.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
          <div className="flex items-center space-x-3 space-x-reverse mb-2">
            <MapPin className="h-5 w-5 text-brand-green dark:text-brand-green" />
            <span className="font-semibold text-gray-900 dark:text-white">العنوان</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 pr-8">{company.address}</p>
        </div>

        {company.phone && (
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
            <div className="flex items-center space-x-3 space-x-reverse mb-2">
              <Phone className="h-5 w-5 text-brand-yellow dark:text-brand-yellow" />
              <span className="font-semibold text-gray-900 dark:text-white">الهاتف</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 pr-8" dir="ltr">{company.phone}</p>
          </div>
        )}

        {company.email && (
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
            <div className="flex items-center space-x-3 space-x-reverse mb-2">
              <Mail className="h-5 w-5 text-brand-orange dark:text-brand-orange" />
              <span className="font-semibold text-gray-900 dark:text-white">البريد الإلكتروني</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 pr-8" dir="ltr">{company.email}</p>
          </div>
        )}

        {company.website && (
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
            <div className="flex items-center space-x-3 space-x-reverse mb-2">
              <Globe className="h-5 w-5 text-brand-red dark:text-brand-red" />
              <span className="font-semibold text-gray-900 dark:text-white">الموقع الإلكتروني</span>
            </div>
            <a 
              href={company.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand-green dark:text-brand-green hover:underline pr-8"
            >
              زيارة الموقع
            </a>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center space-x-3 space-x-reverse mb-4">
          <Tag className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">التخصصات والخدمات</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {company.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-sm">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}