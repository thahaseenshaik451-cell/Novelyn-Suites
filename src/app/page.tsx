import Header from '@/components/header';
import Footer from '@/components/footer';
import Hero from '@/components/sections/hero';
import Rooms from '@/components/sections/rooms';
import Booking from '@/components/sections/booking';
import Gallery from '@/components/sections/gallery';
import Reviews from '@/components/sections/reviews';
import WhatsAppButton from '@/components/whatsapp-button';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Rooms />
        <Booking />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
      <WhatsAppButton phoneNumber="+1234567890" />
      <div className="fixed bottom-4 right-4 z-40">
        <Button asChild size="lg" className="shadow-lg animate-fade-in">
          <a href="#booking">Book Now</a>
        </Button>
      </div>
    </div>
  );
}
