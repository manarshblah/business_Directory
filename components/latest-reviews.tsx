import Link from 'next/link';
import Image from 'next/image';
import { Star, User, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Review {
  id: string;
  companyName: string;
  companySlug: string;
  companyCity: string;
  companyCountry: string;
  companyImage: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

const latestReviews: Review[] = [
  {
    id: '1',
    companyName: 'ABC التقنية',
    companySlug: 'abc-tech',
    companyCity: 'damascus',
    companyCountry: 'sy',
    companyImage: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
    userName: 'أحمد محمد',
    rating: 5,
    comment: 'خدمة ممتازة وفريق محترف جداً. أنصح بالتعامل معهم بشدة.',
    date: '2024-01-15',
  },
  {
    id: '2',
    companyName: 'مستشفى الأخضر',
    companySlug: 'green-hospital',
    companyCity: 'damascus',
    companyCountry: 'sy',
    companyImage: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg',
    userName: 'فاطمة علي',
    rating: 4,
    comment: 'رعاية طبية جيدة وطاقم طبي مؤهل. الانتظار قليل طويل لكن الخدمة تستحق.',
    date: '2024-01-14',
  },
  {
    id: '3',
    companyName: 'ABC التقنية',
    companySlug: 'abc-tech',
    companyCity: 'damascus',
    companyCountry: 'sy',
    companyImage: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
    userName: 'محمد خالد',
    rating: 5,
    comment: 'تطبيق رائع وسهل الاستخدام. شكراً للفريق المطور.',
    date: '2024-01-13',
  },
];

export function LatestReviews() {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          آخر التقييمات
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          اطلع على آراء العملاء حول الشركات والخدمات
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {latestReviews.map((review) => (
          <div
            key={review.id}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6"
          >
            <div className="flex items-center space-x-4 space-x-reverse mb-4">
              <div className="w-12 h-12 relative rounded-xl overflow-hidden">
                <Image
                  src={review.companyImage}
                  alt={review.companyName}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <Link
                  href={`/${review.companyCountry}/city/${review.companyCity}/company/${review.companySlug}`}
                  className="font-bold text-gray-900 dark:text-white hover:text-brand-green dark:hover:text-brand-green transition-colors"
                >
                  {review.companyName}
                </Link>
                <div className="flex items-center space-x-1 space-x-reverse mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? 'text-yellow-500 fill-current'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
              "{review.comment}"
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-2 space-x-reverse">
                <User className="h-4 w-4" />
                <span>{review.userName}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Calendar className="h-4 w-4" />
                <span>{new Date(review.date).toLocaleDateString('ar-SA')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/reviews"
          className="inline-flex items-center px-8 py-4 bg-brand-yellow hover:bg-yellow-600 text-white font-medium rounded-xl transition-colors shadow-lg hover:shadow-xl"
        >
          عرض جميع التقييمات
        </Link>
      </div>
    </section>
  );
}