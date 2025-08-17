'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompanyGalleryProps {
  images: string[];
}

export function CompanyGallery({ images }: CompanyGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">معرض الصور</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group"
            onClick={() => setSelectedImage(index)}
          >
            <Image
              src={image}
              alt={`صورة ${index + 1}`}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 left-0 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            
            {selectedImage > 0 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-1/2 -right-12 transform -translate-y-1/2 text-white hover:bg-white/20"
                onClick={() => setSelectedImage(selectedImage - 1)}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            )}
            
            {selectedImage < images.length - 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-1/2 -left-12 transform -translate-y-1/2 text-white hover:bg-white/20"
                onClick={() => setSelectedImage(selectedImage + 1)}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
            )}
            
            <div className="relative aspect-video max-h-[80vh]">
              <Image
                src={images[selectedImage]}
                alt={`صورة ${selectedImage + 1}`}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}