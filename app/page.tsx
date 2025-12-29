'use client';

import { useData } from '@/lib/providers/DataProvider';
import { PersonaSwitcher } from '@/components/PersonaSwitcher';
import { TaskCard } from '@/components/TaskCard';
import { UnknownCard } from '@/components/UnknownCard';
import { QuickAdd } from '@/components/QuickAdd';
import { TaskStatus, UnknownStatus, Owner } from '@/lib/types';
import { format, isWithinInterval, addDays, startOfDay } from 'date-fns';
import { usePersona } from '@/lib/providers/PersonaProvider';

export default function TodayPage() {
  const { tasks, unknowns, tasksLoading, unknownsLoading, updateTask } = useData();
  const { persona } = usePersona();

  // Filter items based on persona (show items where owner matches persona or is Both)
  const filteredTasks = tasks.filter(
    (task) => task.owner === persona || task.owner === Owner.Both
  );
  const filteredUnknowns = unknowns.filter(
    (unknown) => unknown.owner === persona || unknown.owner === Owner.Both
  );

  // Filter and organize data
  const now = new Date();
  const sevenDaysFromNow = addDays(now, 7);
  const fourteenDaysFromNow = addDays(now, 14);

  // Pinned items (max 5) - tasks and unknowns
  const pinnedTasks = filteredTasks
    .filter((t) => t.pinned && t.status !== TaskStatus.Done)
    .slice(0, 5);
  const pinnedUnknowns = filteredUnknowns
    .filter((u) => u.status === UnknownStatus.Open)
    .slice(0, Math.max(0, 5 - pinnedTasks.length));

  // Due soon tasks (within 7 days)
  const dueSoonTasks = filteredTasks
    .filter(
      (t) =>
        t.dueDate &&
        t.status !== TaskStatus.Done &&
        !t.pinned &&
        t.dueDate >= startOfDay(now) &&
        t.dueDate <= sevenDaysFromNow
    )
    .sort((a, b) => (a.dueDate?.getTime() || 0) - (b.dueDate?.getTime() || 0));

  // Waiting tasks
  const waitingTasks = filteredTasks.filter(
    (t) => t.status === TaskStatus.Waiting && !t.pinned
  );

  // Unknowns decide soon (within 14 days)
  const decideSoonUnknowns = filteredUnknowns
    .filter(
      (u) =>
        u.status === UnknownStatus.Open &&
        u.decideByDate <= fourteenDaysFromNow
    )
    .sort((a, b) => a.decideByDate.getTime() - b.decideByDate.getTime());

  const handleToggleDone = async (taskId: string) => {
    const task = filteredTasks.find((t) => t.id === taskId);
    if (task) {
      await updateTask(taskId, {
        status: task.status === TaskStatus.Done ? TaskStatus.Todo : TaskStatus.Done,
      });
    }
  };

  const handleTogglePin = async (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      await updateTask(taskId, { pinned: !task.pinned });
    }
  };

  if (tasksLoading || unknownsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Today</h1>
            <PersonaSwitcher />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* Pinned Section */}
        {(pinnedTasks.length > 0 || pinnedUnknowns.length > 0) && (
          <section>
            <h2 className="text-lg font-semibold mb-3">📌 Pinned</h2>
            <div className="space-y-2">
              {pinnedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleDone={handleToggleDone}
                  onTogglePin={handleTogglePin}
                />
              ))}
              {pinnedUnknowns.map((unknown) => (
                <UnknownCard key={unknown.id} unknown={unknown} />
              ))}
            </div>
          </section>
        )}

        {/* Due Soon Section */}
        {dueSoonTasks.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3">⏰ Due Soon</h2>
            <div className="space-y-2">
              {dueSoonTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleDone={handleToggleDone}
                  onTogglePin={handleTogglePin}
                />
              ))}
            </div>
          </section>
        )}

        {/* Waiting Section */}
        {waitingTasks.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3">⏸️ Waiting</h2>
            <div className="space-y-2">
              {waitingTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleDone={handleToggleDone}
                  onTogglePin={handleTogglePin}
                />
              ))}
            </div>
          </section>
        )}

        {/* Unknowns Decide Soon */}
        {decideSoonUnknowns.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3">❓ Decide Soon</h2>
            <div className="space-y-2">
              {decideSoonUnknowns.map((unknown) => (
                <UnknownCard key={unknown.id} unknown={unknown} />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {pinnedTasks.length === 0 &&
          pinnedUnknowns.length === 0 &&
          dueSoonTasks.length === 0 &&
          waitingTasks.length === 0 &&
          decideSoonUnknowns.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg mb-2">Nothing to show today!</p>
              <p className="text-sm">Use the + button to add tasks, unknowns, or decisions.</p>
            </div>
          )}
      </div>

      {/* Quick Add Button */}
      <QuickAdd />
    </main>
  );
}
