import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCompanyData } from '@/lib/data';
import { CompanyHeader } from '@/components/company-header';
import { CompanyGallery } from '@/components/company-gallery';
import { CompanyInfo } from '@/components/company-info';
import { CompanyReviews } from '@/components/company-reviews';
import { WorkingHours } from '@/components/working-hours';
import { CompanyMap } from '@/components/company-map';

export async function generateStaticParams() {
  const { companies } = await import('@/lib/data');
  return companies.map((company) => ({
    country: company.country,
    citySlug: company.city,
    slug: company.slug,
  }));
}

export async function generateMetadata({ 
  params 
}: { 
  params: { country: string; citySlug: string; slug: string } 
}): Promise<Metadata> {
  const company = getCompanyData(params.country, params.citySlug, params.slug);
  
  if (!company) {
    return {
      title: 'الشركة غير موجودة',
    };
  }

  return {
    title: `${company.name} | دليل الشركات`,
    description: company.description,
  };
}

export default function CompanyPage({ 
  params 
}: { 
  params: { country: string; citySlug: string; slug: string } 
}) {
  const company = getCompanyData(params.country, params.citySlug, params.slug);

  if (!company) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CompanyHeader company={company} />
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <CompanyGallery images={company.images} />
          <CompanyInfo company={company} />
          <CompanyReviews 
            companyName={company.name}
            overallRating={company.rating}
            totalReviews={company.reviewsCount}
          />
        </div>
        
        <div className="space-y-6">
          <WorkingHours hours={company.workingHours} />
          <CompanyMap 
            location={company.location}
          />
        </div>
      </div>
    </div>
  );
}