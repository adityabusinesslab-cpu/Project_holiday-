'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs: React.FC = () => {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length <= 1) return null;

  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-4 select-none">
      <Link href="/admin/dashboard" className="flex items-center gap-1 hover:text-sky-600 transition-colors">
        <Home className="w-3.5 h-3.5 text-slate-400" />
        <span>Admin</span>
      </Link>

      {segments.slice(1).map((seg, idx) => {
        const isLast = idx === segments.length - 2;
        const href = `/${segments.slice(0, idx + 2).join('/')}`;
        const label = seg.charAt(0).toUpperCase() + seg.slice(1).replace('-', ' ');

        return (
          <React.Fragment key={href}>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            {isLast ? (
              <span className="font-semibold text-slate-900">{label}</span>
            ) : (
              <Link href={href} className="hover:text-sky-600 transition-colors">
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
