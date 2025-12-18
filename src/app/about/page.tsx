import Footer from "@/components/footer";
import Header from "@/components/header";
import { Metadata } from "next";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Award, Target, Users } from "lucide-react";

export const metadata: Metadata = {
    title: 'About Us - Novelyn Suites',
    description: 'Learn about the story, mission, and values of Novelyn Suites.',
};

const aboutImage = PlaceHolderImages.find(img => img.id === 'gallery-exterior');

const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide an unforgettable coastal retreat that combines luxury, comfort, and a deep connection with nature, creating lasting memories for every guest."
    },
    {
      icon: Award,
      title: "Our Vision",
      description: "To be the most sought-after boutique beachside hotel, renowned for our exceptional hospitality, sustainable practices, and serene atmosphere."
    },
    {
      icon: Users,
      title: "Our Values",
      description: "We are committed to guest satisfaction, environmental responsibility, and creating a peaceful, welcoming environment for all."
    }
]

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header />
            <main className="flex-1">
                <section className="bg-secondary py-20 md:py-32">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">About Novelyn Suites</h1>
                        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
                            A perfect place to unwind by the sea, where modern luxury meets the tranquil rythm of the waves.
                        </p>
                    </div>
                </section>

                <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="prose prose-lg max-w-none text-foreground/80">
                            <h2 className="font-headline text-3xl text-primary font-bold mb-4">Our Story</h2>
                            <p>
                                Founded in 2015, Novelyn Suites was born from a dream to create a peaceful stay by the sea. We envisioned a place where guests could escape the hustle and bustle of daily life and find a calm coastal retreat for families and couples alike.
                            </p>
                            <p>
                                Our journey began with a single, elegant room facing the ocean, and has since grown into a beloved destination for those seeking a stylish hotel with a beach atmosphere. We are more than just a hotel; we are a thoughtfully designed beach rooms experience, dedicated to providing comfort and serenity.
                            </p>
                             <p>
                                We believe in offering a quiet beachside accommodation where every detail is curated to ensure a relaxing and memorable stay. Welcome to our slice of paradise.
                            </p>
                        </div>
                        <div className="relative h-96 w-full overflow-hidden rounded-lg shadow-2xl">
                             {aboutImage && (
                                <Image
                                src={aboutImage.imageUrl}
                                alt={aboutImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={aboutImage.imageHint}
                                />
                            )}
                        </div>
                    </div>
                </section>
                
                <section className="bg-secondary">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value) => (
                            <div key={value.title} className="text-center p-8">
                            <div className="flex justify-center mb-4">
                                <div className="bg-primary text-primary-foreground rounded-full p-4">
                                <value.icon className="h-8 w-8" />
                                </div>
                            </div>
                            <h3 className="font-headline text-2xl font-bold text-primary">{value.title}</h3>
                            <p className="mt-2 text-foreground/80">{value.description}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
