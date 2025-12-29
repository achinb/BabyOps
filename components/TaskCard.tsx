'use client';

import { Task, TaskStatus, Owner, Category } from '@/lib/types';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onToggleDone?: (taskId: string) => void;
  onTogglePin?: (taskId: string) => void;
  onClick?: (task: Task) => void;
}

export function TaskCard({ task, onToggleDone, onTogglePin, onClick }: TaskCardProps) {
  const isDone = task.status === TaskStatus.Done;

  return (
    <div
      className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
        isDone ? 'opacity-60' : ''
      }`}
      onClick={() => onClick?.(task)}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {task.pinned && <span className="text-lg">📌</span>}
            <h3 className={`font-medium ${isDone ? 'line-through' : ''}`}>
              {task.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <span className={`px-2 py-0.5 rounded ${
              task.owner === Owner.Me ? 'bg-blue-100 text-blue-800' :
              task.owner === Owner.Wife ? 'bg-pink-100 text-pink-800' :
              'bg-purple-100 text-purple-800'
            }`}>
              {task.owner}
            </span>
            <span className="px-2 py-0.5 bg-gray-100 rounded">
              {task.category}
            </span>
            {task.dueDate && (
              <span className={task.dueDate < new Date() ? 'text-red-600 font-medium' : ''}>
                Due: {format(task.dueDate, 'MMM d')}
              </span>
            )}
            {task.status === TaskStatus.Waiting && task.nextAction && (
              <span className="text-orange-600">⏸️ {task.nextAction}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onTogglePin && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin(task.id);
              }}
              className="p-1 hover:bg-gray-200 rounded"
              aria-label={task.pinned ? 'Unpin' : 'Pin'}
            >
              {task.pinned ? '📌' : '📍'}
            </button>
          )}
          {onToggleDone && (
            <input
              type="checkbox"
              checked={isDone}
              onChange={(e) => {
                e.stopPropagation();
                onToggleDone(task.id);
              }}
              className="w-5 h-5 cursor-pointer"
            />
          )}
        </div>
      </div>
    </div>
  );
}

