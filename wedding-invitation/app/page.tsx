import Navigation from '@/components/Navigation';
import HeroTitle from '@/components/HeroTitle';
import HeroImage from '@/components/HeroImage';
import LinkCards from '@/components/LinkCards';
import OurStory from '@/components/OurStory';
import DetailsHero from '@/components/DetailsHero';
import DetailsIntro from '@/components/DetailsIntro';
import InfoCards from '@/components/InfoCards';
import LocationMap from '@/components/LocationMap';
import Countdown from '@/components/Countdown';
import RSVPForm from '@/components/RSVPForm';
import Registry from '@/components/Registry';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Home Section */}
      <HeroTitle />
      <HeroImage />
      <LinkCards />
      
      {/* Our Story Section */}
      <OurStory />
      
      {/* Details Section */}
      <DetailsHero />
      <DetailsIntro />
      <InfoCards />
      
      {/* Location & Travel */}
      <LocationMap />
      
      {/* Countdown */}
      <Countdown />
      
      {/* RSVP Form */}
      <RSVPForm />
      
      {/* Registry (optional, can be hidden via config) */}
      <Registry />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}
