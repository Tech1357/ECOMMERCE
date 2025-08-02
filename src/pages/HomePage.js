import React from 'react';
import HeroSection from '../components/HeroSection';
import SpecialsSection from '../components/SpecialsSection';
import ContinueShoppingSection from '../components/ContinueShoppingSection';
import CategorySection from '../components/CategorySection';

function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecialsSection />
      <ContinueShoppingSection />
      <CategorySection />
    </>
  );
}

export default HomePage;