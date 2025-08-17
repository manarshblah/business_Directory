import { Metadata } from 'next';
import { AdvancedSearchFilters } from '@/components/advanced-search-filters';
import { CompaniesGrid } from '@/components/companies-grid';
import { companies } from '@/lib/data';

export const metadata: Metadata = {
  title: 'البحث المتقدم | مربعات',
  description: 'ابحث عن الشركات والخدمات باستخدام الفلاتر المتقدمة',
};

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          البحث المتقدم
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          استخدم الفلاتر المتقدمة للعثور على الشركات والخدمات المناسبة لك
        </p>
      </div>

      <AdvancedSearchFilters />

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          نتائج البحث
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          تم العثور على {companies.length} شركة
        </p>
      </div>

      <CompaniesGrid companies={companies} />
    </div>
  );
}