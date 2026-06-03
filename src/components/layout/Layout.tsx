import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopBar from '@/components/sections/TopBar';
import HeaderBar from '@/components/sections/HeaderBar';
import Navbar from '@/components/sections/Navbar';
import Footer from './Footer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <ScrollToTop />
      <TopBar />
      {/*
       * `relative` establishes the containing block so Navbar's
       * `absolute bottom-0 translate-y-1/2` is scoped to this wrapper.
       */}
      <div className="relative">
        <HeaderBar />
        <Navbar />
      </div>
      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
