'use client';

import React, { useState } from 'react';
import { HolidayItem } from '../types';
import { FormInput } from '@/components/admin/form/Input';
import { FormSelect } from '@/components/admin/form/Select';
import { Save, Calendar, Plus, Trash2 } from 'lucide-react';

export interface HolidayManagementProps {
  initialData: HolidayItem[];
  onSave: (data: HolidayItem[]) => void;
}

export const HolidayManagement: React.FC<HolidayManagementProps> = ({ initialData, onSave }) => {
  const [holidays, setHolidays] = useState<HolidayItem[]>(initialData);
  const [newDate, setNewDate] = useState<string>('');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newType, setNewType] = useState<HolidayItem['type']>('Public Holiday');

  React.useEffect(() => {
    setHolidays(initialData);
  }, [initialData]);

  const handleAddHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDate || !newTitle) return;

    const newItem: HolidayItem = {
      id: `h_${Date.now()}`,
      date: newDate,
      title: newTitle,
      type: newType,
    };

    const updated = [...holidays, newItem];
    setHolidays(updated);
    setNewDate('');
    setNewTitle('');
    onSave(updated);
  };

  const handleDeleteHoliday = (id: string) => {
    const updated = holidays.filter((h) => h.id !== id);
    setHolidays(updated);
    onSave(updated);
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-sky-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Holiday & Closed Days Manager</h3>
            <p className="text-xs text-slate-500 font-medium">Add clinic holidays, personal leave, or maintenance closures to block booking calendar slots.</p>
          </div>
        </div>
      </div>

      {/* Add Holiday Form */}
      <form onSubmit={handleAddHoliday} className="p-4 bg-sky-50/50 rounded-xl border border-sky-100 space-y-3">
        <h4 className="text-xs font-bold text-sky-900 uppercase tracking-wider">Add New Closed Date</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <FormInput
            label="Holiday Date"
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />
          <FormInput
            label="Title / Occasion"
            placeholder="e.g. Annual Clinic Maintenance"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <FormSelect
            label="Closure Category"
            value={newType}
            onChange={(e) => setNewType(e.target.value as HolidayItem['type'])}
            options={[
              { label: 'Public Holiday', value: 'Public Holiday' },
              { label: 'Personal Leave', value: 'Personal Leave' },
              { label: 'Clinic Maintenance', value: 'Clinic Maintenance' },
              { label: 'Closed Day', value: 'Closed Day' },
            ]}
          />
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Holiday</span>
          </button>
        </div>
      </form>

      {/* Holiday List Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Title / Occasion</th>
              <th className="py-3 px-4">Closure Type</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {holidays.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-slate-400 font-medium">
                  No holidays configured yet.
                </td>
              </tr>
            ) : (
              holidays.map((h) => (
                <tr key={h.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">{h.date}</td>
                  <td className="py-3 px-4">{h.title}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                      {h.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleDeleteHoliday(h.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Remove Holiday"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
