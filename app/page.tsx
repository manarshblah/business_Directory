import { Metadata } from 'next';
import { HomeHero } from '@/components/home-hero';
import { CountriesGrid } from '@/components/countries-grid';
import { FeaturedCompanies } from '@/components/featured-companies';
import { SearchSection } from '@/components/search-section';
import { LatestReviews } from '@/components/latest-reviews';
import { ServicesCategories } from '@/components/services-categories';

export const metadata: Metadata = {
  title: 'الصفحة الرئيسية | مربعات',
  description: 'اكتشف أفضل الشركات في جميع أنحاء العالم. ابحث عن الشركات حسب الدولة والمدينة والفئة',
};

export default function HomePage() {
  return (
    <div className="space-y-12">
      <HomeHero />
      <SearchSection />
      <ServicesCategories />
      <CountriesGrid />
      <FeaturedCompanies />
      <LatestReviews />
    </div>
  );
}