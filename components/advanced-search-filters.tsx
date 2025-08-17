'use client';

import { useState } from 'react';
import { Search, Filter, MapPin, Building2, Star, Calendar, DollarSign, Clock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { categories, countries, cities } from '@/lib/data';

interface AdvancedSearchFiltersProps {
  onFiltersChange?: (filters: any) => void;
  showLocationFilter?: boolean;
  showCategoryFilter?: boolean;
  showRatingFilter?: boolean;
  showPriceFilter?: boolean;
  showHoursFilter?: boolean;
}

export function AdvancedSearchFilters({
  onFiltersChange,
  showLocationFilter = true,
  showCategoryFilter = true,
  showRatingFilter = true,
  showPriceFilter = true,
  showHoursFilter = true,
}: AdvancedSearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<string>('');
  const [openNow, setOpenNow] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCategoryToggle = (categorySlug: string) => {
    setSelectedCategories(prev => 
      prev.includes(categorySlug)
        ? prev.filter(c => c !== categorySlug)
        : [...prev, categorySlug]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCountry('');
    setSelectedCity('');
    setSelectedCategories([]);
    setSelectedRating(null);
    setPriceRange('');
    setOpenNow(false);
  };

  const filteredCities = selectedCountry 
    ? cities.filter(city => city.country === selectedCountry)
    : cities;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="ابحث عن شركة، خدمة، أو كلمة مفتاحية..."
          className="w-full pr-12 pl-4 py-4 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Button
          variant={isExpanded ? "default" : "outline"}
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center"
        >
          <Filter className="h-4 w-4 ml-2" />
          فلاتر متقدمة
        </Button>
        
        {showHoursFilter && (
          <Button
            variant={openNow ? "default" : "outline"}
            size="sm"
            onClick={() => setOpenNow(!openNow)}
            className="flex items-center"
          >
            <Clock className="h-4 w-4 ml-2" />
            مفتوح الآن
          </Button>
        )}

        {selectedRating && (
          <Badge variant="secondary" className="flex items-center">
            <Star className="h-3 w-3 ml-1" />
            {selectedRating} نجوم فأكثر
            <X 
              className="h-3 w-3 mr-1 cursor-pointer" 
              onClick={() => setSelectedRating(null)}
            />
          </Badge>
        )}

        {selectedCategories.length > 0 && (
          <Badge variant="secondary" className="flex items-center">
            <Building2 className="h-3 w-3 ml-1" />
            {selectedCategories.length} فئة
            <X 
              className="h-3 w-3 mr-1 cursor-pointer" 
              onClick={() => setSelectedCategories([])}
            />
          </Badge>
        )}
      </div>

      {/* Advanced Filters */}
      {isExpanded && (
        <div className="border-t border-gray-200 dark:border-gray-600 pt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Location Filters */}
            {showLocationFilter && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <MapPin className="h-4 w-4 ml-2" />
                  الموقع
                </h4>
                <div className="space-y-3">
                  <select
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    value={selectedCountry}
                    onChange={(e) => {
                      setSelectedCountry(e.target.value);
                      setSelectedCity('');
                    }}
                  >
                    <option value="">جميع الدول</option>
                    {countries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                  
                  <select
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    disabled={!selectedCountry}
                  >
                    <option value="">جميع المدن</option>
                    {filteredCities.map((city) => (
                      <option key={city.slug} value={city.slug}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Category Filters */}
            {showCategoryFilter && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Building2 className="h-4 w-4 ml-2" />
                  الفئات
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {categories.map((category) => (
                    <div key={category.slug} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={category.slug}
                        checked={selectedCategories.includes(category.slug)}
                        onCheckedChange={() => handleCategoryToggle(category.slug)}
                      />
                      <label
                        htmlFor={category.slug}
                        className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
                      >
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Rating Filter */}
            {showRatingFilter && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Star className="h-4 w-4 ml-2" />
                  التقييم
                </h4>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={`rating-${rating}`}
                        checked={selectedRating === rating}
                        onCheckedChange={(checked) => 
                          setSelectedRating(checked ? rating : null)
                        }
                      />
                      <label
                        htmlFor={`rating-${rating}`}
                        className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer flex items-center"
                      >
                        <div className="flex items-center ml-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < rating
                                  ? 'text-yellow-500 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        فأكثر
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Price Filter */}
            {showPriceFilter && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <DollarSign className="h-4 w-4 ml-2" />
                  الأسعار
                </h4>
                <div className="space-y-2">
                  {['منخفض', 'متوسط', 'مرتفع', 'فاخر'].map((price) => (
                    <div key={price} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={`price-${price}`}
                        checked={priceRange === price}
                        onCheckedChange={(checked) => 
                          setPriceRange(checked ? price : '')
                        }
                      />
                      <label
                        htmlFor={`price-${price}`}
                        className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
                      >
                        {price}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-600">
            <Button variant="outline" onClick={clearFilters}>
              مسح الفلاتر
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Search className="h-4 w-4 ml-2" />
              تطبيق الفلاتر
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}