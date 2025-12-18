import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-beach');

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="font-headline text-5xl font-bold leading-tight drop-shadow-2xl md:text-7xl lg:text-8xl">
          Your Seaside Sanctuary
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-200 drop-shadow-lg md:text-xl">
          Escape to Novelyn Suites, where luxury meets the ocean. Unforgettable views, unparalleled comfort.
        </p>
        <Button asChild size="lg" className="mt-10 bg-accent text-accent-foreground hover:bg-accent/90">
          <a href="#booking">Book Your Escape</a>
        </Button>
      </div>
    </section>
  );
}
