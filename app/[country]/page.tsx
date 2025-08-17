import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CountryHeader } from '@/components/country-header';
import { CitiesGrid } from '@/components/cities-grid';
import { CompaniesGrid } from '@/components/companies-grid';
import { AdvancedSearchFilters } from '@/components/advanced-search-filters';
import { getCountryData, getCountryCities, getCountryCompanies } from '@/lib/data';

export async function generateStaticParams() {
  const { countries } = await import('@/lib/data');
  return countries.map((countryItem) => ({
    country: countryItem.code,
  }));
}

export async function generateMetadata({ params }: { params: { country: string } }): Promise<Metadata> {
  const countryData = getCountryData(params.country);
  
  if (!countryData) {
    return {
      title: 'الدولة غير موجودة',
    };
  }

  return {
    title: `${countryData.name} | دليل الشركات`,
    description: `اكتشف أفضل الشركات في ${countryData.name}. ابحث عن الشركات حسب المدينة والفئة`,
  };
}

export default function CountryPage({ params }: { params: { country: string } }) {
  const countryData = getCountryData(params.country);
  const cities = getCountryCities(params.country);
  const companies = getCountryCompanies(params.country);

  if (!countryData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CountryHeader country={countryData} />
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">المدن الرئيسية</h2>
        <CitiesGrid cities={cities} countryCode={params.country} />
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">الشركات</h2>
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