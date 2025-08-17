import Image from 'next/image';
import { Star, MapPin, Phone, Globe, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Company } from '@/lib/data';

interface CompanyHeaderProps {
  company: Company;
}

export function CompanyHeader({ company }: CompanyHeaderProps) {
  return (
    <div className="relative">
      <div className="relative h-64 rounded-2xl overflow-hidden">
        <Image
          src={company.image}
          alt={company.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>
      
      <div className="absolute bottom-0 right-0 p-8 text-white">
        <div className="mb-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{company.name}</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            {company.description}
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center space-x-2 space-x-reverse bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="font-semibold">{company.rating}</span>
            <span className="text-sm">({company.reviewsCount} تقييم)</span>
          </div>
          
          <div className="flex items-center space-x-2 space-x-reverse bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
            <MapPin className="h-4 w-4" />
            <span>{company.city}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {company.tags.map((tag) => (
            <Badge key={tag} className="bg-blue-500/80 hover:bg-blue-500 text-white">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {company.phone && (
            <Button variant="secondary" size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30">
              <Phone className="h-4 w-4 ml-1" />
              اتصل الآن
            </Button>
          )}
          {company.website && (
            <Button variant="secondary" size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30">
              <Globe className="h-4 w-4 ml-1" />
              زيارة الموقع
            </Button>
          )}
          {company.email && (
            <Button variant="secondary" size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30">
              <Mail className="h-4 w-4 ml-1" />
              راسلنا
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}