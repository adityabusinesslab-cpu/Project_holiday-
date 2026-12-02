'use client';

import React, { useState } from 'react';
import { BrandingConfig } from '../types';
import { FormInput } from '@/components/admin/form/Input';
import { Save, Palette, Image } from 'lucide-react';

export interface BrandingConfigFormProps {
  initialData: BrandingConfig;
  onSave: (data: BrandingConfig) => void;
}

export const BrandingConfigForm: React.FC<BrandingConfigFormProps> = ({ initialData, onSave }) => {
  const [config, setConfig] = useState<BrandingConfig>(initialData);

  React.useEffect(() => {
    setConfig(initialData);
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(config);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-sky-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Branding & Theme Aesthetics</h3>
            <p className="text-xs text-slate-500 font-medium">Customize clinic logos, primary palette colors, and dashboard aesthetic identity.</p>
          </div>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-all"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Branding</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Public Website Logo URL"
          placeholder="/logo.png"
          value={config.clinicLogoUrl}
          onChange={(e) => setConfig({ ...config, clinicLogoUrl: e.target.value })}
        />
        <FormInput
          label="Dashboard Header Logo URL"
          placeholder="/logo.png"
          value={config.dashboardLogoUrl}
          onChange={(e) => setConfig({ ...config, dashboardLogoUrl: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Color (Hex)</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.primaryColor}
              onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
              className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5"
            />
            <input
              type="text"
              value={config.primaryColor}
              onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
              className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Secondary Color (Hex)</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.secondaryColor}
              onChange={(e) => setConfig({ ...config, secondaryColor: e.target.value })}
              className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5"
            />
            <input
              type="text"
              value={config.secondaryColor}
              onChange={(e) => setConfig({ ...config, secondaryColor: e.target.value })}
              className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Accent Color (Hex)</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.accentColor}
              onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
              className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5"
            />
            <input
              type="text"
              value={config.accentColor}
              onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
              className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
