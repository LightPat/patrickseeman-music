import Hero from '@/components/Hero';
import About from '@/components/About';
import Shows from '@/components/Shows';
import YouTubeSection from '@/components/YouTubeSection';
import Repertoire from '@/components/Repertoire';
import Connect from '@/components/Connect';
import Footer from '@/components/Footer';

export const revalidate = 3600; // Revalidate every hour

export default function Home() {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[480px] -z-10 bg-gradient-to-b from-accent/12 via-accent/5 to-transparent pointer-events-none" />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <Hero />
        <About />
        <Shows />
        <YouTubeSection />
        <Repertoire />
        <Connect />
        <Footer />
      </main>
    </>
  );
}
