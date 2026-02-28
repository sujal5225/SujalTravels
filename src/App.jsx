import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Activities from './components/Activities';
import Stats from './components/Stats';
import Packages from './components/Packages';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import About from './components/About';
import PackagesPage from './components/PackagesPage';
import ContactPage from './components/ContactPage';
import GalleryPage from './components/GalleryPage';
import NotFound from './components/NotFound';
import BookingPage from './components/BookingPage';
import { packagesData } from './data/packages';
import { useEffect } from 'react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentPackage, setCurrentPackage] = useState(null);

  const handlePageChange = (pageId) => {
    if (pageId.startsWith('booking/')) {
      const slug = pageId.split('/')[1];
      const pkg = packagesData.find(p => p.slug === slug);
      if (pkg) {
        setCurrentPackage(pkg);
        setCurrentPage('booking-details');
        window.history.pushState(null, '', `/${pageId}`);
      } else {
        setCurrentPage('404');
        window.history.pushState(null, '', `/${pageId}`);
      }
    } else {
      setCurrentPage(pageId);
      window.history.pushState(null, '', pageId === 'home' ? '/' : `/${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getNavTheme = () => {
    if (currentPage === 'home' || currentPage === 'about' || currentPage === '404') return 'dark';
    return 'light';
  };

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.slice(1);

      if (!path || path === 'home') {
        setCurrentPage('home');
        return;
      }

      if (path.startsWith('booking/')) {
        const slug = path.split('/')[1];
        const pkg = packagesData.find(p => p.slug === slug);
        if (pkg) {
          setCurrentPackage(pkg);
          setCurrentPage('booking-details');
        } else {
          setCurrentPage('404');
        }
        return;
      }

      const validPages = ['about', 'packages', 'contact', 'gallery'];
      if (validPages.includes(path)) {
        setCurrentPage(path);
      } else {
        setCurrentPage('404');
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-outfit">
      <Navbar
        onPageChange={handlePageChange}
        currentPage={currentPage}
        theme={getNavTheme()}
      />
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero />
            <Activities />
            <Stats />
            <Packages />
            <Reviews />
            <FAQ />
          </>
        ) : currentPage === 'about' ? (
          <About />
        ) : currentPage === 'packages' ? (
          <PackagesPage onPageChange={handlePageChange} />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'gallery' ? (
          <GalleryPage onPageChange={handlePageChange} />
        ) : currentPage === 'booking-details' ? (
          <BookingPage pkg={currentPackage} onPageChange={handlePageChange} />
        ) : (
          <NotFound onPageChange={handlePageChange} />
        )}
      </main>
      <Footer onPageChange={handlePageChange} />
    </div>
  );
}

export default App;
