import React from 'react';
import Header from './components/Header';
import Slider from './components/Slider';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="portfolio-app">
      {/* 1. Header Component */}
      <Header />

      <main className="main-content">
        {/* 2. Slider / Hero Component */}
        <Slider />

        {/* 3. Work Component (Projects, Skills, Education, Languages) */}
        <Work />

        {/* 4. Contact Component */}
        <Contact />
      </main>

      {/* 5. Footer Component */}
      <Footer />
    </div>
  );
}

export default App;
