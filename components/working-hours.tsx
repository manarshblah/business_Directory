'use client';

import { Clock } from 'lucide-react';

interface WorkingHoursProps {
  hours: {
    [key: string]: {
      open: string;
      close: string;
      closed?: boolean;
    };
  };
}

export function WorkingHours({ hours }: WorkingHoursProps) {
  const daysOrder = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <div className="flex items-center space-x-3 space-x-reverse mb-6">
        <Clock className="h-6 w-6 text-brand-green dark:text-brand-green" />
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">ساعات العمل</h3>
      </div>
      
      <div className="space-y-3">
        {daysOrder.map((day) => {
          const dayHours = hours[day];
          if (!dayHours) return null;
          
          return (
            <div key={day} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
              <span className="font-medium text-gray-900 dark:text-white">{day}</span>
              {dayHours.closed ? (
                <span className="text-red-500 font-medium">مغلق</span>
              ) : (
                <span className="text-gray-600 dark:text-gray-400" dir="ltr">
                  {dayHours.open} - {dayHours.close}
                </span>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
        <p className="text-sm text-brand-green dark:text-brand-green">
          💡 ننصح بالاتصال للتأكد من أوقات العمل قبل الزيارة
        </p>
      </div>
    </div>
  );
}