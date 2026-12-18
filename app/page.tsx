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
      {/* Full-width spotlight gradient behind the header */}
      <div className="absolute inset-x-0 top-0 h-[520px] -z-10 pointer-events-none bg-[radial-gradient(ellipse_70%_70%_at_50%_100%,_var(--tw-gradient-stops))] from-accent/20 via-accent/8 to-transparent" />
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
