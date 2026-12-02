'use client';

import React, { useState } from 'react';
import { DaySchedule } from '../types';
import { Save, Clock } from 'lucide-react';

export interface BusinessHoursEditorProps {
  initialData: DaySchedule[];
  onSave: (data: DaySchedule[]) => void;
}

export const BusinessHoursEditor: React.FC<BusinessHoursEditorProps> = ({ initialData, onSave }) => {
  const [schedule, setSchedule] = useState<DaySchedule[]>(initialData);

  React.useEffect(() => {
    setSchedule(initialData);
  }, [initialData]);

  const handleChange = (index: number, field: keyof DaySchedule, value: any) => {
    const updated = [...schedule];
    updated[index] = { ...updated[index], [field]: value };
    setSchedule(updated);
  };

  const handleSave = () => {
    onSave(schedule);
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-sky-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Weekly Operating Hours</h3>
            <p className="text-xs text-slate-500 font-medium">Set opening, closing, and lunch/break times for each day of the week.</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all min-h-[42px] sm:min-h-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Hours</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="py-3 px-4">Day</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Open Time</th>
              <th className="py-3 px-4">Close Time</th>
              <th className="py-3 px-4">Break Start</th>
              <th className="py-3 px-4">Break End</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {schedule.map((item, idx) => (
              <tr key={item.day} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">{item.day}</td>
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => handleChange(idx, 'isOpen', !item.isOpen)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                      item.isOpen
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {item.isOpen ? 'Open Day' : 'Closed Day'}
                  </button>
                </td>
                <td className="py-3 px-4">
                  <input
                    type="time"
                    disabled={!item.isOpen}
                    value={item.openTime}
                    onChange={(e) => handleChange(idx, 'openTime', e.target.value)}
                    className="p-2 sm:p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 disabled:opacity-40 min-h-[38px] sm:min-h-0"
                  />
                </td>
                <td className="py-3 px-4">
                  <input
                    type="time"
                    disabled={!item.isOpen}
                    value={item.closeTime}
                    onChange={(e) => handleChange(idx, 'closeTime', e.target.value)}
                    className="p-2 sm:p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 disabled:opacity-40 min-h-[38px] sm:min-h-0"
                  />
                </td>
                <td className="py-3 px-4">
                  <input
                    type="time"
                    disabled={!item.isOpen}
                    value={item.breakStart || ''}
                    onChange={(e) => handleChange(idx, 'breakStart', e.target.value)}
                    className="p-2 sm:p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 disabled:opacity-40 min-h-[38px] sm:min-h-0"
                  />
                </td>
                <td className="py-3 px-4">
                  <input
                    type="time"
                    disabled={!item.isOpen}
                    value={item.breakEnd || ''}
                    onChange={(e) => handleChange(idx, 'breakEnd', e.target.value)}
                    className="p-2 sm:p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 disabled:opacity-40 min-h-[38px] sm:min-h-0"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
