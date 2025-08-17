'use client';

import { useState } from 'react';
import { Star, User, Calendar, ThumbsUp, ThumbsDown, Flag, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
  notHelpful: number;
  verified: boolean;
  photos?: string[];
}

interface CompanyReviewsProps {
  companyName: string;
  overallRating: number;
  totalReviews: number;
}

const sampleReviews: Review[] = [
  {
    id: '1',
    userName: 'أحمد محمد',
    rating: 5,
    title: 'خدمة ممتازة وفريق محترف',
    comment: 'تعاملت مع هذه الشركة لتطوير موقع إلكتروني وكانت التجربة رائعة. الفريق محترف جداً والتسليم في الوقت المحدد. أنصح بالتعامل معهم بشدة.',
    date: '2024-01-15',
    helpful: 12,
    notHelpful: 1,
    verified: true,
  },
  {
    id: '2',
    userName: 'فاطمة علي',
    rating: 4,
    title: 'جودة عالية مع بعض التأخير',
    comment: 'العمل المنجز ذو جودة عالية والفريق متعاون، لكن كان هناك تأخير بسيط في التسليم. بشكل عام تجربة جيدة.',
    date: '2024-01-10',
    helpful: 8,
    notHelpful: 2,
    verified: true,
  },
  {
    id: '3',
    userName: 'محمد خالد',
    rating: 5,
    title: 'تطبيق رائع وسهل الاستخدام',
    comment: 'طوروا لي تطبيق محمول وكان فوق التوقعات. التصميم جميل والأداء ممتاز. شكراً للفريق المطور.',
    date: '2024-01-05',
    helpful: 15,
    notHelpful: 0,
    verified: true,
  },
  {
    id: '4',
    userName: 'سارة أحمد',
    rating: 3,
    title: 'خدمة جيدة لكن يمكن تحسينها',
    comment: 'الخدمة جيدة بشكل عام لكن التواصل يحتاج تحسين. كان من الصعب الوصول إليهم أحياناً.',
    date: '2023-12-28',
    helpful: 5,
    notHelpful: 3,
    verified: false,
  },
  {
    id: '5',
    userName: 'عمر حسن',
    rating: 5,
    title: 'أفضل شركة تقنية تعاملت معها',
    comment: 'خبرة ممتازة من البداية للنهاية. الفريق فهم متطلباتي بدقة وسلم العمل بجودة عالية. سأتعامل معهم مرة أخرى بالتأكيد.',
    date: '2023-12-20',
    helpful: 20,
    notHelpful: 1,
    verified: true,
  },
];

export function CompanyReviews({ companyName, overallRating, totalReviews }: CompanyReviewsProps) {
  const [reviews, setReviews] = useState(sampleReviews);
  const [sortBy, setSortBy] = useState('newest');
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);

  const ratingDistribution = [
    { stars: 5, count: 45, percentage: 60 },
    { stars: 4, count: 20, percentage: 27 },
    { stars: 3, count: 8, percentage: 11 },
    { stars: 2, count: 1, percentage: 1 },
    { stars: 1, count: 1, percentage: 1 },
  ];

  const filteredReviews = reviews.filter(review => {
    if (filterRating && review.rating !== filterRating) return false;
    if (showVerifiedOnly && !review.verified) return false;
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'highest':
        return b.rating - a.rating;
      case 'lowest':
        return a.rating - b.rating;
      case 'helpful':
        return b.helpful - a.helpful;
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-8">
      {/* Reviews Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          تقييمات العملاء
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Overall Rating */}
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
              {overallRating}
            </div>
            <div className="flex items-center justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < Math.floor(overallRating)
                      ? 'text-yellow-500 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              بناءً على {totalReviews} تقييم
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center space-x-3 space-x-reverse">
                <div className="flex items-center space-x-1 space-x-reverse w-16">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {item.stars}
                  </span>
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                </div>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4 space-x-reverse">
            <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <select
              className="border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">الأحدث</option>
              <option value="oldest">الأقدم</option>
              <option value="highest">الأعلى تقييماً</option>
              <option value="lowest">الأقل تقييماً</option>
              <option value="helpful">الأكثر فائدة</option>
            </select>

            <select
              className="border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              value={filterRating || ''}
              onChange={(e) => setFilterRating(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">جميع التقييمات</option>
              <option value="5">5 نجوم</option>
              <option value="4">4 نجوم</option>
              <option value="3">3 نجوم</option>
              <option value="2">2 نجوم</option>
              <option value="1">1 نجمة</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 space-x-reverse">
            <input
              type="checkbox"
              id="verified-only"
              checked={showVerifiedOnly}
              onChange={(e) => setShowVerifiedOnly(e.target.checked)}
              className="rounded"
            />
            <label htmlFor="verified-only" className="text-sm text-gray-600 dark:text-gray-400">
              التقييمات المؤكدة فقط
            </label>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.map((review) => (
          <div key={review.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="flex items-start space-x-4 space-x-reverse">
              <Avatar className="w-12 h-12">
                <AvatarImage src={review.userAvatar} />
                <AvatarFallback>
                  {review.userName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {review.userName}
                    </h4>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs">
                        مؤكد
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(review.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? 'text-yellow-500 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {review.title}
                </h5>

                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {review.comment}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <button className="flex items-center space-x-1 space-x-reverse text-sm text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400">
                      <ThumbsUp className="h-4 w-4" />
                      <span>مفيد ({review.helpful})</span>
                    </button>
                    <button className="flex items-center space-x-1 space-x-reverse text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                      <ThumbsDown className="h-4 w-4" />
                      <span>غير مفيد ({review.notHelpful})</span>
                    </button>
                  </div>
                  <button className="flex items-center space-x-1 space-x-reverse text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                    <Flag className="h-4 w-4" />
                    <span>إبلاغ</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" size="lg">
          عرض المزيد من التقييمات
        </Button>
      </div>
    </div>
  );
}