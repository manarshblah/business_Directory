import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CityHeader } from '@/components/city-header';
import { CompaniesGrid } from '@/components/companies-grid';
import { AdvancedSearchFilters } from '@/components/advanced-search-filters';
import { getCityData, getCityCompanies } from '@/lib/data';

export async function generateStaticParams() {
  const { countries, cities } = await import('@/lib/data');
  const params = [];
  
  for (const countryItem of countries) {
    const countryCities = cities.filter(city => city.country === countryItem.code);
    for (const city of countryCities) {
      params.push({
        country: countryItem.code,
        citySlug: city.slug,
      });
    }
  }
  
  return params;
}

export async function generateMetadata({ 
  params 
}: { 
  params: { country: string; citySlug: string } 
}): Promise<Metadata> {
  const cityData = getCityData(params.country, params.citySlug);
  
  if (!cityData) {
    return {
      title: 'المدينة غير موجودة',
    };
  }

  return {
    title: `${cityData.name} | دليل الشركات`,
    description: `اكتشف أفضل الشركات في ${cityData.name}. ابحث عن الشركات حسب الفئة والتخصص`,
  };
}

export default function CityPage({ 
  params 
}: { 
  params: { country: string; citySlug: string } 
}) {
  const cityData = getCityData(params.country, params.citySlug);
  const companies = getCityCompanies(params.country, params.citySlug);

  if (!cityData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CityHeader city={cityData} />
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">الشركات في {cityData.name}</h2>
        <AdvancedSearchFilters 
          showLocationFilter={false}
          showCategoryFilter={true}
          showRatingFilter={true}
          showPriceFilter={true}
          showHoursFilter={true}
        />
        <CompaniesGrid companies={companies} />
      </div>
    </div>
  );
}