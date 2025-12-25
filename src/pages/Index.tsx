import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { SystemArchitecture } from '@/components/SystemArchitecture';
import { TechnicalSection } from '@/components/TechnicalSection';
import { TechStack, Statistics, Footer } from '@/components/TechStack';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <SystemArchitecture />
      <TechnicalSection />
      <TechStack />
      <Statistics />
      <Footer />
    </div>
  );
};

export default Index;
