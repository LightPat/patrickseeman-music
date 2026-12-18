import Hero from '@/components/Hero';
import FeaturedSection from '@/components/FeaturedSection';
import About from '@/components/About';
import Shows from '@/components/Shows';
import YouTubeSection from '@/components/YouTubeSection';
import Repertoire from '@/components/Repertoire';
import Connect from '@/components/Connect';
import Footer from '@/components/Footer';

export const revalidate = 3600; // Revalidate every hour

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Hero />
      <FeaturedSection />
      <About />
      <Shows />
      <YouTubeSection />
      <Repertoire />
      <Connect />
      <Footer />
    </main>
  );
}
