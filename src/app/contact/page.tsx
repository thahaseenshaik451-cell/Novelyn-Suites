import Footer from "@/components/footer";
import Header from "@/components/header";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
    title: 'Contact Us - Novelyn Suites',
    description: 'Get in touch with Novelyn Suites. We are here to help with your inquiries.',
};

const mapPlaceholder = PlaceHolderImages.find(img => img.id === 'map-location');

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header />
            <main className="flex-1">
                 <section className="bg-secondary py-20 md:py-32">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">Contact Us</h1>
                        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
                            We're here to help. Reach out with any questions or for booking assistance.
                        </p>
                    </div>
                </section>

                <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="font-headline text-3xl font-bold text-primary mb-6">Get in Touch</h2>
                            <form className="space-y-6">
                                <Input type="text" placeholder="Your Name" required />
                                <Input type="email" placeholder="Your Email" required />
                                <Textarea placeholder="Your Message" rows={5} required />
                                <Button type="submit" size="lg">Send Message</Button>
                            </form>
                        </div>
                        <div className="space-y-8">
                             <div>
                                <h3 className="font-headline text-xl font-semibold text-primary mb-4">Contact Information</h3>
                                <ul className="space-y-4 text-foreground/80">
                                    <li className="flex items-center gap-4">
                                        <Mail className="h-6 w-6 text-accent" />
                                        <a href="mailto:contact@novelynsuites.com" className="hover:text-primary">contact@novelynsuites.com</a>
                                    </li>
                                    <li className="flex items-center gap-4">
                                        <Phone className="h-6 w-6 text-accent" />
                                        <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
                                    </li>
                                    <li className="flex items-center gap-4">
                                        <MapPin className="h-6 w-6 text-accent" />
                                        <span>123 Ocean Drive, Beachfront City, 12345</span>
                                    </li>
                                </ul>
                            </div>
                             <div className="relative h-80 w-full overflow-hidden rounded-lg border-2 border-accent/20 shadow-lg">
                                {mapPlaceholder && (
                                    <Image
                                    src={mapPlaceholder.imageUrl}
                                    alt={mapPlaceholder.description}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={mapPlaceholder.imageHint}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    )
}
