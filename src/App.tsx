import { useState } from 'react';
import { CollectionsSection } from './components/CollectionsSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { HighlightsStrip } from './components/HighlightsStrip';
import { InstagramStrip } from './components/InstagramStrip';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { StorySection } from './components/StorySection';
import { VisitUsSection } from './components/VisitUsSection';
import { CollectionCategory } from './data/swayaData';

export default function App() {
  const [highlightedCategory, setHighlightedCategory] = useState<
    CollectionCategory['id'] | 'All'
  >('All');

  const handleSelectCollection = (category: CollectionCategory['id']) => {
    setHighlightedCategory(category);
    const arrivalsEl = document.getElementById('new-arrivals');
    if (arrivalsEl) {
      arrivalsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#23171A] overflow-x-hidden">
      <Header />

      <main>
        {/* 1. Hero Slideshow */}
        <HeroSlideshow />

        {/* 2. Three Highlights */}
        <HighlightsStrip />

        {/* 3. Our Collections */}
        <CollectionsSection onSelectCategory={handleSelectCollection} />

        {/* 4. New Arrivals */}
        <NewArrivalsSection
          highlightedCategory={highlightedCategory}
          onClearFilter={() => setHighlightedCategory('All')}
        />

        {/* 5. The Swaya Story */}
        <StorySection />

        {/* 6. Customer Reviews */}
        <ReviewsCarousel />

        {/* 7. Instagram Strip */}
        <InstagramStrip />

        {/* 8. Visit Us */}
        <VisitUsSection />
      </main>

      {/* 9. Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
