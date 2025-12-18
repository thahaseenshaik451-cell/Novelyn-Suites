'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function Gallery({ preview = false }: { preview?: boolean }) {
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const galleryImageIds = [
    'gallery-pool',
    'gallery-lobby',
    'gallery-beach-sunset',
    'gallery-dining',
    'gallery-suite-view',
    'gallery-exterior',
    'gallery-spa',
  ];

  const imagesToShow = preview ? galleryImageIds.slice(0, 4) : galleryImageIds;
  const imagePlaceholders = imagesToShow.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  const galleryLayout = [
    'col-span-2 row-span-2',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-1 row-span-2',
    'col-span-1 row-span-1',
    'col-span-2 row-span-1',
  ];

  return (
    <section id="gallery" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            {preview ? 'A Glimpse of Paradise' : 'Moments at Novelyn'}
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            {preview ? 'Explore the beauty that awaits you.' : 'Discover the beauty and serenity of our suites and their surroundings.'}
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-6xl">
          <Dialog>
            <div className="grid auto-rows-[250px] grid-cols-2 gap-4 md:grid-cols-4">
              {loading
                ? Array.from({ length: preview ? 4 : 7 }).map((_, index) => (
                    <Skeleton key={index} className={cn('w-full h-full', galleryLayout[index % galleryLayout.length])} />
                  ))
                : imagePlaceholders.map((image, index) => (
                    image && (
                      <DialogTrigger key={image.id} asChild onClick={() => setSelectedImage(image.imageUrl)}>
                        <motion.div
                          className={cn('group relative cursor-pointer overflow-hidden rounded-lg shadow-lg', galleryLayout[index % galleryLayout.length])}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                            className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                            data-ai-hint={image.imageHint}
                          />
                          <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/40" />
                        </motion.div>
                      </DialogTrigger>
                    )
                  ))}
            </div>
            {selectedImage && (
               <DialogContent className="max-w-4xl p-0">
                <Image src={selectedImage} alt="Enlarged gallery view" width={1200} height={800} className="rounded-lg object-contain" />
              </DialogContent>
            )}
          </Dialog>
        </div>
         {preview && (
           <div className="mt-12 text-center">
             <Button asChild size="lg">
               <Link href="/gallery">View Full Gallery</Link>
             </Button>
           </div>
         )}
      </div>
    </section>
  );
}
