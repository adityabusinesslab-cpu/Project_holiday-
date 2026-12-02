'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, X, Loader2, Calendar, Users, Clock } from 'lucide-react';
import { SearchResultItem } from '@/features/dashboard/types';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  results?: SearchResultItem[];
  isSearching?: boolean;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  results = [],
  isSearching = false,
  placeholder = 'Global search patients, appointments, phone...',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val);
    setIsOpen(val.trim().length >= 2);
  };

  const getResultIcon = (type: SearchResultItem['type']) => {
    switch (type) {
      case 'appointment':
        return <Calendar className="w-3.5 h-3.5 text-sky-600 shrink-0" />;
      case 'patient':
        return <Users className="w-3.5 h-3.5 text-blue-600 shrink-0" />;
      case 'followup':
        return <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
    }
  };

  return (
    <div className="relative flex-1 max-w-lg">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => value.trim().length >= 2 && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-9 pr-9 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-xs"
        />
        {isSearching ? (
          <Loader2 className="w-3.5 h-3.5 text-sky-600 animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
        ) : value ? (
          <button
            onClick={() => {
              onChange('');
              setIsOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </div>

      {/* Dropdown Live Search Results */}
      {isOpen && value.trim().length >= 2 && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in duration-150 max-h-80 overflow-y-auto">
          <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
            <span>Search Results</span>
            <span>{results.length} found</span>
          </div>

          {results.length === 0 ? (
            <div className="py-4 text-center text-xs text-slate-400 font-medium">
              No matching appointments, patients, or follow-ups found.
            </div>
          ) : (
            <div className="space-y-1 mt-1">
              {results.map((res) => (
                <Link
                  key={res.id}
                  href={res.href}
                  onClick={() => setIsOpen(false)}
                  className="p-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors block text-xs"
                >
                  <div className="mt-0.5">{getResultIcon(res.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 leading-snug">{res.title}</p>
                    <p className="text-[11px] text-sky-700 font-medium">{res.subtitle}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{res.details}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
