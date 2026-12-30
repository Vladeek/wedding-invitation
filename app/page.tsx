import Hero from '@/components/Hero';
import Greeting from '@/components/Greeting';
import Programme from '@/components/Programme';
import Details from '@/components/Details';
import Gifts from '@/components/Gifts';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-[color:var(--c-ivory)] overflow-x-hidden">
      <Hero />
      <Greeting />
      <Programme />
      <Details />
      <Gifts />
      <Footer />
    </main>
  );
}
