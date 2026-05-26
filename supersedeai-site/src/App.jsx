import { BookingForm } from './components/BookingForm';
import { DiagnosisSection } from './components/DiagnosisSection';
import { Hero } from './components/Hero';
import { MethodSection } from './components/MethodSection';
import { Nav } from './components/Nav';
import { PainSection } from './components/PainSection';
import { SalesUseCase } from './components/SalesUseCase';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <Nav />
      <main>
        <Hero />
        <PainSection />
        <DiagnosisSection />
        <MethodSection />
        <SalesUseCase />
        <ServicesSection />
        <BookingForm />
      </main>
    </div>
  );
}
