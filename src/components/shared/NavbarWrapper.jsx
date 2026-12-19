'use client';

import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

function NavbarContent() {
  const pathname = usePathname();

  // Hide navbar on /dashboard and any sub-routes like /dashboard/settings
  if (pathname?.startsWith('/dashboard')) {
    return null;
  }

  return <Navbar />;
}

export default function NavbarWrapper() {
  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className="navbar min-h-16 bg-base-100 shadow-sm"
        >
          <div className="navbar-start">
            <div className="h-8 w-24 animate-pulse rounded bg-base-300" />
          </div>
          <div className="navbar-end">
            <div className="h-8 w-16 animate-pulse rounded bg-base-300" />
          </div>
        </div>
      }
    >
      <NavbarContent />
    </Suspense>
  );
}