'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import Footer from '@/components/footer';
import Header from '@/components/header';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { addDocumentNonBlocking, useFirestore } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

// Note: This is a client component, so metadata should be exported from a server component if needed.
// export const metadata: Metadata = {
//     title: 'Contact Us - Novelyn Suites',
//     description: 'Get in touch with Novelyn Suites. We are here to help with your inquiries.',
// };

const mapPlaceholder = PlaceHolderImages.find((img) => img.id === 'map-location');

export default function ContactPage() {
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof contactSchema>) {
    if (!firestore) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Cannot connect to the database. Please try again later.",
        });
        return;
    }
    
    const contactsCol = collection(firestore, 'contacts');
    addDocumentNonBlocking(contactsCol, {
        ...values,
        submittedAt: serverTimestamp(),
    });

    toast({
      title: 'Message Sent!',
      description: "Thank you for reaching out. We'll get back to you soon.",
    });

    form.reset();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="bg-secondary py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-4xl font-bold text-primary md:text-6xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-foreground/80">
              We're here to help. Reach out with any questions or for booking
              assistance.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary mb-6">
                Get in Touch
              </h2>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Email</FormLabel>
                        <FormControl>
                          <Input placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us how we can help..."
                            rows={5}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="lg">
                    Send Message
                  </Button>
                </form>
              </Form>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-headline text-xl font-semibold text-primary mb-4">
                  Contact Information
                </h3>
                <ul className="space-y-4 text-foreground/80">
                  <li className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-accent" />
                    <a
                      href="mailto:contact@novelynsuites.com"
                      className="hover:text-primary"
                    >
                      contact@novelynsuites.com
                    </a>
                  </li>
                  <li className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-accent" />
                    <a href="tel:+1234567890" className="hover:text-primary">
                      (123) 456-7890
                    </a>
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
  );
}
