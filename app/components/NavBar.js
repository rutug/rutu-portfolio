'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import NavIcon from './NavIcon';
import { useClientValue } from './useClientValue';

// The clock shows the time here.
const LOCATION = 'Pune, India';
const TIME_ZONE = 'Asia/Kolkata';
const LAST_UPDATED = '30 Dec 2026';

const NavigationBar = ({
  items = [
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'About', href: '/about', icon: 'about' },
    { label: 'Work', href: '/work', icon: 'work' },
  ]
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const isLoggedIn = useClientValue(() => localStorage.getItem('loggedIn') === '1', false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: TIME_ZONE
      }));
    };

    updateTime();

    const timeInterval = setInterval(updateTime, 1000);
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(timeInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, pathname]);

  const handleLogout = () => {
    router.push('/logout');
  };

  const selected = items.findIndex((item) => item.href === pathname);
  const bubble = selected >= 0 && (
    <span
      aria-hidden="true"
      className="liquid-bubble absolute inset-y-0 left-0 rounded-full"
      style={{ width: `${100 / items.length}%`, transform: `translateX(${selected * 100}%)` }}
    />
  );

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:flex justify-between items-center fixed top-0 left-0 right-0 px-6 py-2 z-50 bg-gradient-to-b from-[#0a0a0a] from-70% to-transparent">
        <div className="text-sm text-gray-400">
          {LOCATION}
        </div>

        <div className="flex justify-center">
          <nav aria-label="Main" className="liquid-glass flex items-center rounded-full p-1.5">
            <div className="relative grid auto-cols-[7rem] grid-flow-col">
              {bubble}
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  transitionTypes={(pathname === '/') !== (item.href === '/') ? ['glide'] : undefined}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className={`relative flex h-11 items-center justify-center gap-2 rounded-full text-sm font-medium transition duration-300 active:scale-90
                    ${pathname === item.href ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                >
                  <NavIcon name={item.icon} active={pathname === item.href} className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
            {isLoggedIn && (
              <button onClick={handleLogout} className="flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-gray-300 hover:text-white">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            )}
          </nav>
        </div>

        <div className="flex flex-col items-end text-sm text-gray-400">
          <div>{currentTime}</div>
          <div className="text-xs">Last updated: {LAST_UPDATED}</div>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden">
        {/* First layer: Base background with gradient */}
        <div className="fixed top-0 left-0 right-0 h-20 z-40 bg-gradient-to-b from-black via-black/70 to-transparent pointer-events-none" />

        {/* Second layer: Content with blur */}
        <div className="fixed top-0 left-0 right-0 z-50">
          <div className="relative px-4 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-md bg-black/40">
            <div className="flex justify-between items-center gap-4 text-xs text-gray-400">
              <div className="min-w-0 truncate">{LOCATION}</div>
              <div className="shrink-0 text-right">
                <div>{currentTime}</div>
                <div className="text-right">Last updated: {LAST_UPDATED}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden fixed bottom-0 left-0 right-0 z-[100] px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-gradient-to-t pointer-events-none from-[#0a0a0a]/90 via-[#0a0a0a]/60 to-transparent
        transform transition-transform duration-300 ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <nav aria-label="Main" className={`relative flex justify-center ${isVisible ? 'pointer-events-auto' : ''}`}>
          <div className="liquid-glass flex rounded-full p-1.5">
            <div className="relative grid auto-cols-[4.75rem] grid-flow-col min-[360px]:auto-cols-[5.25rem]">
              {bubble}
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  transitionTypes={(pathname === '/') !== (item.href === '/') ? ['glide'] : undefined}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className={`relative flex h-[3.25rem] touch-manipulation flex-col items-center justify-center rounded-full text-xs transition duration-300 active:scale-90
                    ${pathname === item.href ? 'font-medium text-white' : 'text-gray-300'}`}
                >
                  <NavIcon name={item.icon} active={pathname === item.href} className="mb-0.5 h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </div>
            {isLoggedIn && (
              <button onClick={handleLogout} className="flex h-[3.25rem] touch-manipulation flex-col items-center justify-center px-3 text-xs text-gray-300">
                <LogOut className="mb-0.5 h-5 w-5" />
                <span>Logout</span>
              </button>
            )}
          </div>
        </nav>
      </div>
    </>
  );
};

export default NavigationBar;