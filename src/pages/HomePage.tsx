import React from 'react';
import { Hero, FabricCollections, AluminumFrames, Contact } from '../components';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <FabricCollections />
      <AluminumFrames />
      <Contact />
    </>
  );
};

export default HomePage;