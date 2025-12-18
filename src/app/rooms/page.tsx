import Footer from "@/components/footer";
import Header from "@/components/header";
import Rooms from "@/components/sections/rooms";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Our Rooms - Novelyn Suites',
  description: 'Explore our luxurious and comfortable rooms, each with a stunning ocean view.',
};


export default function RoomsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header/>
            <main className="flex-1">
                <Rooms />
            </main>
            <Footer />
        </div>
    )
}
