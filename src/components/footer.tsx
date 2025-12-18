import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/components/icons';

const footerNavs = [
  { href: '/rooms', label: 'Our Rooms' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/#booking', label: 'Booking' },
];

const socialLinks = [
  { href: '#', icon: Icons.facebook, name: 'Facebook' },
  { href: '#', icon: Icons.instagram, name: 'Instagram' },
  { href: '#', icon: Icons.twitter, name: 'Twitter' },
];

const contactInfo = [
  { icon: MapPin, text: '123 Ocean Drive, Beachfront City, 12345' },
  { icon: Phone, text: '(123) 456-7890' },
  { icon: Mail, text: 'contact@novelynsuites.com' },
];

const mapPlaceholder = PlaceHolderImages.find(img => img.id === 'map-location');

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground" id="contact">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Link href="/" className="font-headline text-3xl font-bold text-primary">
              Novelyn Suites
            </Link>
            <p className="mt-4 max-w-xs text-sm">
              Experience the tranquility of the ocean and the luxury of our suites. Your perfect getaway awaits.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-secondary-foreground transition-colors hover:text-accent"
                  aria-label={link.name}
                >
                  <link.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-2 lg:grid-cols-3">
            <div>
              <p className="font-headline text-lg font-medium text-primary">Quick Links</p>
              <ul className="mt-4 space-y-2">
                {footerNavs.map((nav) => (
                  <li key={nav.label}>
                    <Link href={nav.href} className="text-sm transition-colors hover:text-accent">
                      {nav.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-headline text-lg font-medium text-primary">Contact Us</p>
              <ul className="mt-4 space-y-3">
                {contactInfo.map((info, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <info.icon className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                    <span className="text-sm">{info.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-48 w-full overflow-hidden rounded-lg border-2 border-accent/20 shadow-lg">
              {mapPlaceholder && (
                <Image
                  src={mapPlaceholder.imageUrl}
                  alt={mapPlaceholder.description}
                  fill
                  className="object-cover"
                  data-ai-hint={mapPlaceholder.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <p className="absolute bottom-2 left-2 text-xs font-bold text-white">Find us on the map</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-primary/20 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Novelyn Suites Online. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
