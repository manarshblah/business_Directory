import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryHeader } from '@/components/category-header';
import { CompaniesGrid } from '@/components/companies-grid';
import { AdvancedSearchFilters } from '@/components/advanced-search-filters';
import { getCategoryData, getCategoryCompanies } from '@/lib/data';

export async function generateStaticParams() {
  const { countries, categories } = await import('@/lib/data');
  const params = [];
  
  for (const countryItem of countries) {
    for (const category of categories) {
      params.push({
        country: countryItem.code,
        category: category.slug,
      });
    }
  }
  
  return params;
}

export async function generateMetadata({ 
  params 
}: { 
  params: { country: string; category: string } 
}): Promise<Metadata> {
  const categoryData = getCategoryData(params.category);
  
  if (!categoryData) {
    return {
      title: 'الفئة غير موجودة',
    };
  }

  return {
    title: `${categoryData.name} | دليل الشركات`,
    description: `اكتشف أفضل شركات ${categoryData.name} في البلد المحدد`,
  };
}

export default function CategoryPage({ 
  params 
}: { 
  params: { country: string; category: string } 
}) {
  const categoryData = getCategoryData(params.category);
  const companies = getCategoryCompanies(params.country, params.category);

  if (!categoryData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CategoryHeader category={categoryData} />

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">شركات {categoryData.name}</h2>
        <AdvancedSearchFilters 
          showLocationFilter={true}
          showCategoryFilter={false}
          showRatingFilter={true}
          showPriceFilter={true}
          showHoursFilter={true}
        />
        <CompaniesGrid companies={companies} />
      </div>
    </div>
  );
}