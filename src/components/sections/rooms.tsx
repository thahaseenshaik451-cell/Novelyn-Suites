'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Wifi, Tv, Wind, Utensils, ParkingCircle, Star } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

import { rooms as roomData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Amenity } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

const amenityIcons: Record<Amenity, React.FC<LucideProps>> = {
  wifi: Wifi,
  tv: Tv,
  'air-conditioning': Wind,
  kitchenette: Utensils,
  parking: ParkingCircle,
  'ocean-view': Star,
};

function RoomCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-60 w-full" />
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="mb-4 h-12 w-full" />
        <div className="flex flex-wrap gap-2">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Rooms() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="rooms" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Our Luxurious Rooms
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Each of our rooms is designed to provide you with the utmost comfort and a breathtaking view of the ocean.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <>
              <RoomCardSkeleton />
              <RoomCardSkeleton />
              <RoomCardSkeleton />
            </>
          ) : (
            roomData.map((room) => {
              const image = PlaceHolderImages.find((img) => img.id === room.imageId);
              return (
                <Card key={room.id} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                  {image && (
                    <div className="relative h-60 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={room.name}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl text-primary">{room.name}</CardTitle>
                    <CardDescription className="text-accent font-semibold">{room.price}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between">
                    <p className="mb-6 text-sm text-foreground/80">{room.description}</p>
                    <div>
                      <h4 className="mb-2 font-semibold">Amenities:</h4>
                      <div className="flex flex-wrap gap-2">
                        {room.amenities.map((amenity) => {
                          const Icon = amenityIcons[amenity];
                          return (
                            <Badge key={amenity} variant="secondary" className="gap-2 border-accent/20">
                              <Icon className="h-4 w-4" />
                              <span className="capitalize">{amenity.replace('-', ' ')}</span>
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
