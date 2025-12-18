import Footer from "@/components/footer";
import Header from "@/components/header";
import Gallery from "@/components/sections/gallery";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Gallery - Novelyn Suites',
    description: 'Discover the beauty and serenity of our suites and their surroundings through our gallery.',
};

export default function GalleryPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header />
            <main className="flex-1">
                <Gallery />
            </main>
            <Footer />
        </div>
    )
}
