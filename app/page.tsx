import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import HeroSection from './_components/hero-section';
import AboutSection from './_components/about-section';
import ServicesSection from './_components/services-section';
import TestimonialsSection from './_components/testimonials-section';
import ContactSection from './_components/contact-section';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-dim to-transparent opacity-30" />
      <AboutSection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-dim to-transparent opacity-30" />
      <ServicesSection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-dim to-transparent opacity-30" />
      <TestimonialsSection />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-dim to-transparent opacity-30" />
      <ContactSection />
      <Footer />
    </main>
  );
}
