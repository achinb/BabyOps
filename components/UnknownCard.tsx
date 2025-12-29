'use client';

import { Unknown, Owner, UnknownStatus } from '@/lib/types';
import { format } from 'date-fns';

interface UnknownCardProps {
  unknown: Unknown;
  onClick?: (unknown: Unknown) => void;
}

export function UnknownCard({ unknown, onClick }: UnknownCardProps) {
  const isOverdue = unknown.decideByDate < new Date();
  const daysUntil = Math.ceil((unknown.decideByDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <div
      className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
        isOverdue ? 'border-red-300 bg-red-50' : ''
      }`}
      onClick={() => onClick?.(unknown)}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium mb-1">{unknown.question}</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <span className={`px-2 py-0.5 rounded ${
              unknown.owner === Owner.Me ? 'bg-blue-100 text-blue-800' :
              unknown.owner === Owner.Wife ? 'bg-pink-100 text-pink-800' :
              'bg-purple-100 text-purple-800'
            }`}>
              {unknown.owner}
            </span>
            <span className="px-2 py-0.5 bg-gray-100 rounded">
              {unknown.category}
            </span>
            <span className={isOverdue ? 'text-red-600 font-medium' : daysUntil <= 7 ? 'text-orange-600' : ''}>
              Decide by: {format(unknown.decideByDate, 'MMM d, yyyy')}
              {isOverdue && ' (Overdue!)'}
            </span>
          </div>
          {unknown.notes && (
            <p className="text-sm text-gray-500 mt-2">{unknown.notes}</p>
          )}
        </div>
      </div>
    </div>
  );
}

