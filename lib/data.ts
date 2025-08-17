export interface Country {
  code: string;
  name: string;
  flag: string;
  image: string;
  description: string;
  companiesCount: number;
}

export interface City {
  slug: string;
  name: string;
  country: string;
  image: string;
  description: string;
  companiesCount: number;
}

export interface Category {
  slug: string;
  name: string;
  icon: string;
  description: string;
}

export interface Company {
  slug: string;
  name: string;
  description: string;
  category: string;
  city: string;
  country: string;
  image: string;
  images: string[];
  phone: string;
  email: string;
  website: string;
  address: string;
  tags: string[];
  rating: number;
  reviewsCount: number;
  location: {
    lat: number;
    lng: number;
  };
  workingHours: {
    [key: string]: {
      open: string;
      close: string;
      closed?: boolean;
    };
  };
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

// Sample data
export const countries: Country[] = [
  {
    code: 'sy',
    name: 'سوريا',
    flag: '🇸🇾',
    image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg',
    description: 'اكتشف أفضل الشركات والخدمات في سوريا',
    companiesCount: 450,
  },
  {
    code: 'lb',
    name: 'لبنان',
    flag: '🇱🇧',
    image: 'https://images.pexels.com/photos/2413613/pexels-photo-2413613.jpeg',
    description: 'دليل شامل للشركات في لبنان',
    companiesCount: 320,
  },
  {
    code: 'jo',
    name: 'الأردن',
    flag: '🇯🇴',
    image: 'https://images.pexels.com/photos/1583582/pexels-photo-1583582.jpeg',
    description: 'دليل الشركات الأردنية',
    companiesCount: 280,
  },
  {
    code: 'eg',
    name: 'مصر',
    flag: '🇪🇬',
    image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
    description: 'دليل شامل للشركات في مصر',
    companiesCount: 650,
  },
];

export const cities: City[] = [
  {
    slug: 'damascus',
    name: 'دمشق',
    country: 'sy',
    image: 'https://images.pexels.com/photos/2318271/pexels-photo-2318271.jpeg',
    description: 'عاصمة سوريا ومركز الأعمال',
    companiesCount: 200,
  },
  {
    slug: 'aleppo',
    name: 'حلب',
    country: 'sy',
    image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg',
    description: 'المدينة التجارية الكبرى',
    companiesCount: 150,
  },
  {
    slug: 'beirut',
    name: 'بيروت',
    country: 'lb',
    image: 'https://images.pexels.com/photos/2413613/pexels-photo-2413613.jpeg',
    description: 'عاصمة لبنان ومركز المال والأعمال',
    companiesCount: 180,
  },
  {
    slug: 'amman',
    name: 'عمان',
    country: 'jo',
    image: 'https://images.pexels.com/photos/1583582/pexels-photo-1583582.jpeg',
    description: 'العاصمة الأردنية',
    companiesCount: 160,
  },
];

export const categories: Category[] = [
  {
    slug: 'technology',
    name: 'التكنولوجيا',
    icon: 'Laptop',
    description: 'شركات التكنولوجيا والبرمجة',
  },
  {
    slug: 'healthcare',
    name: 'الرعاية الصحية',
    icon: 'Heart',
    description: 'المستشفيات والعيادات الطبية',
  },
  {
    slug: 'education',
    name: 'التعليم',
    icon: 'GraduationCap',
    description: 'المدارس والجامعات ومراكز التدريب',
  },
  {
    slug: 'finance',
    name: 'المالية والمصرفية',
    icon: 'Banknote',
    description: 'البنوك وشركات التأمين والاستثمار',
  },
  {
    slug: 'food',
    name: 'الأغذية والمطاعم',
    icon: 'Utensils',
    description: 'المطاعم والكافيهات وتجارة الأغذية',
  },
  {
    slug: 'retail',
    name: 'التجارة والبيع',
    icon: 'ShoppingBag',
    description: 'المتاجر ومراكز التسوق',
  },
];

export const companies: Company[] = [
  {
    slug: 'abc-tech',
    name: 'ABC التقنية',
    description: 'شركة رائدة في مجال تطوير البرمجيات والتطبيقات المحمولة',
    category: 'technology',
    city: 'damascus',
    country: 'sy',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
    images: [
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
      'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
      'https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg',
    ],
    phone: '+963 11 2345678',
    email: 'info@abc-tech.sy',
    website: 'https://abc-tech.sy',
    address: 'شارع بغداد، دمشق، سوريا',
    tags: ['تطوير المواقع', 'التطبيقات المحمولة', 'الذكاء الاصطناعي'],
    rating: 4.8,
    reviewsCount: 124,
    location: {
      lat: 33.5138,
      lng: 36.2765,
    },
    workingHours: {
      'الأحد': { open: '09:00', close: '17:00' },
      'الاثنين': { open: '09:00', close: '17:00' },
      'الثلاثاء': { open: '09:00', close: '17:00' },
      'الأربعاء': { open: '09:00', close: '17:00' },
      'الخميس': { open: '09:00', close: '17:00' },
      'الجمعة': { closed: true, open: '', close: '' },
      'السبت': { open: '09:00', close: '14:00' },
    },
    socialMedia: {
      facebook: 'https://facebook.com/abctech',
      twitter: 'https://twitter.com/abctech',
      linkedin: 'https://linkedin.com/company/abctech',
    },
  },
  {
    slug: 'green-hospital',
    name: 'مستشفى الأخضر',
    description: 'مستشفى متخصص في الرعاية الصحية الشاملة مع أحدث التقنيات الطبية',
    category: 'healthcare',
    city: 'damascus',
    country: 'sy',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg',
    images: [
      'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg',
      'https://images.pexels.com/photos/139398/pexels-photo-139398.jpeg',
      'https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg',
    ],
    phone: '+963 11 3456789',
    email: 'info@green-hospital.sy',
    website: 'https://green-hospital.sy',
    address: 'شارع الثورة، دمشق، سوريا',
    tags: ['طب عام', 'جراحة', 'طوارئ', 'أطفال'],
    rating: 4.6,
    reviewsCount: 89,
    location: {
      lat: 33.5102,
      lng: 36.2913,
    },
    workingHours: {
      'الأحد': { open: '08:00', close: '20:00' },
      'الاثنين': { open: '08:00', close: '20:00' },
      'الثلاثاء': { open: '08:00', close: '20:00' },
      'الأربعاء': { open: '08:00', close: '20:00' },
      'الخميس': { open: '08:00', close: '20:00' },
      'الجمعة': { open: '08:00', close: '20:00' },
      'السبت': { open: '08:00', close: '20:00' },
    },
    socialMedia: {
      facebook: 'https://facebook.com/greenhospital',
    },
  },
];

// Helper functions
export function getCountryData(countryCode: string): Country | undefined {
  return countries.find(c => c.code === countryCode);
}

export function getCountryCities(countryCode: string): City[] {
  return cities.filter(c => c.country === countryCode);
}

export function getCountryCompanies(countryCode: string): Company[] {
  return companies.filter(c => c.country === countryCode);
}

export function getCityData(countryCode: string, citySlug: string): City | undefined {
  return cities.find(c => c.country === countryCode && c.slug === citySlug);
}

export function getCityCompanies(countryCode: string, citySlug: string): Company[] {
  return companies.filter(c => c.country === countryCode && c.city === citySlug);
}

export function getCompanyData(countryCode: string, citySlug: string, companySlug: string): Company | undefined {
  return companies.find(c => c.country === countryCode && c.city === citySlug && c.slug === companySlug);
}

export function getCategoryData(categorySlug: string): Category | undefined {
  return categories.find(c => c.slug === categorySlug);
}

export function getCategoryCompanies(countryCode: string, categorySlug: string): Company[] {
  return companies.filter(c => c.country === countryCode && c.category === categorySlug);
}