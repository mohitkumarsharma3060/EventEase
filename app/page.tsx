// app/page.tsx
import { auth } from "@/auth"; // Server-side auth helper
import Navbar from "@/components/layout/Navbar"; // Client component
import Hero from "@/components/landing/Hero"; // Client component
import WhyChoose from "@/components/landing/WhyChoose"; // Client component
import PopularEvents from "@/components/landing/PopularEvents"; // Client component
import CallToAction from "@/components/landing/CallToAction"; // Client component
import Footer from "@/components/layout/Footer"; // Client component

export default async function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <WhyChoose />
        <PopularEvents />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
