import HeroBanner from '../components/home/HeroBanner.jsx';
import SpecialitiesExplore from '../components/home/SpecialitiesExplore.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import DoctorsSection from '../components/home/DoctorsSection.jsx';
import TestimonialsCarousel from '../components/home/TestimonialsCarousel.jsx';
import CitiesGrid from '../components/home/CitiesGrid.jsx';
import FAQAccordion from '../components/home/FAQAccordion.jsx';

export default function Home() {
  return (
    <>
      {/* 1. Hero banner + Inline Appointment form */}
      <HeroBanner />

      {/* 2. Specialties & Surgeries Explorer */}
      <SpecialitiesExplore />

      {/* 3. Why Choose Us */}
      <WhyChooseUs />

      {/* 5. Doctors Section */}
      <DoctorsSection />

      {/* 6. Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 7. Cities Grid */}
      <CitiesGrid />

      {/* 8. FAQ Accordion */}
      <FAQAccordion />
    </>
  );
}
