import Link from 'next/link';
import { 
  Laptop, 
  Heart, 
  GraduationCap, 
  Banknote, 
  Utensils, 
  ShoppingBag,
  Car,
  Home,
  Briefcase,
  Scissors,
  Wrench,
  Camera
} from 'lucide-react';

interface ServiceCategory {
  slug: string;
  name: string;
  icon: any;
  description: string;
  color: string;
  count: number;
}

const serviceCategories: ServiceCategory[] = [
  {
    slug: 'technology',
    name: 'التكنولوجيا',
    icon: Laptop,
    description: 'تطوير المواقع والتطبيقات',
    color: 'bg-blue-500',
    count: 120,
  },
  {
    slug: 'healthcare',
    name: 'الرعاية الصحية',
    icon: Heart,
    description: 'المستشفيات والعيادات',
    color: 'bg-red-500',
    count: 85,
  },
  {
    slug: 'education',
    name: 'التعليم',
    icon: GraduationCap,
    description: 'المدارس ومراكز التدريب',
    color: 'bg-green-500',
    count: 95,
  },
  {
    slug: 'finance',
    name: 'المالية',
    icon: Banknote,
    description: 'البنوك والاستثمار',
    color: 'bg-yellow-500',
    count: 65,
  },
  {
    slug: 'food',
    name: 'الأغذية',
    icon: Utensils,
    description: 'المطاعم والكافيهات',
    color: 'bg-orange-500',
    count: 150,
  },
  {
    slug: 'retail',
    name: 'التجارة',
    icon: ShoppingBag,
    description: 'المتاجر والتسوق',
    color: 'bg-purple-500',
    count: 110,
  },
  {
    slug: 'automotive',
    name: 'السيارات',
    icon: Car,
    description: 'صيانة وبيع السيارات',
    color: 'bg-gray-600',
    count: 75,
  },
  {
    slug: 'real-estate',
    name: 'العقارات',
    icon: Home,
    description: 'بيع وإيجار العقارات',
    color: 'bg-indigo-500',
    count: 90,
  },
  {
    slug: 'business',
    name: 'الأعمال',
    icon: Briefcase,
    description: 'الاستشارات والخدمات',
    color: 'bg-teal-500',
    count: 80,
  },
  {
    slug: 'beauty',
    name: 'التجميل',
    icon: Scissors,
    description: 'صالونات ومراكز التجميل',
    color: 'bg-pink-500',
    count: 60,
  },
  {
    slug: 'maintenance',
    name: 'الصيانة',
    icon: Wrench,
    description: 'خدمات الصيانة والإصلاح',
    color: 'bg-amber-600',
    count: 70,
  },
  {
    slug: 'photography',
    name: 'التصوير',
    icon: Camera,
    description: 'استوديوهات التصوير',
    color: 'bg-violet-500',
    count: 45,
  },
];

export function ServicesCategories() {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          المهن والخدمات
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          اكتشف جميع الخدمات والمهن المتاحة في منطقتك
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {serviceCategories.map((category) => {
          const IconComponent = category.icon;
          return (
            <Link
              key={category.slug}
              href={`/sy/category/${category.slug}`}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 text-center"
            >
              <div className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <IconComponent className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-green dark:group-hover:text-brand-green transition-colors">
                {category.name}
              </h3>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {category.description}
              </p>
              
              <div className="text-xs text-gray-500 dark:text-gray-500">
                {category.count} خدمة
              </div>
            </Link>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/services"
          className="inline-flex items-center px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white font-medium rounded-xl transition-colors shadow-lg hover:shadow-xl"
        >
          عرض جميع الخدمات
        </Link>
      </div>
    </section>
  );
}