'use client';

import { useState } from 'react';
import { TaskStatus, Owner, Category, UnknownStatus } from '@/lib/types';
import { useData } from '@/lib/providers/DataProvider';

type AddType = 'task' | 'unknown' | 'decision' | null;

export function QuickAdd() {
  const [isOpen, setIsOpen] = useState(false);
  const [addType, setAddType] = useState<AddType>(null);
  const { createTask, createUnknown, createDecision } = useData();

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskOwner, setTaskOwner] = useState<Owner>(Owner.Me);
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskCategory, setTaskCategory] = useState<Category>(Category.Other);
  const [taskPinned, setTaskPinned] = useState(false);

  // Unknown form state
  const [unknownQuestion, setUnknownQuestion] = useState('');
  const [unknownDecideBy, setUnknownDecideBy] = useState('');
  const [unknownOwner, setUnknownOwner] = useState<Owner>(Owner.Me);
  const [unknownCategory, setUnknownCategory] = useState<Category>(Category.Other);
  const [unknownNotes, setUnknownNotes] = useState('');

  // Decision form state
  const [decisionText, setDecisionText] = useState('');
  const [decisionCategory, setDecisionCategory] = useState<Category>(Category.Other);
  const [decisionWhy, setDecisionWhy] = useState('');

  const handleSubmitTask = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTask({
      title: taskTitle,
      owner: taskOwner,
      dueDate: taskDueDate ? new Date(taskDueDate) : undefined,
      status: TaskStatus.Todo,
      category: taskCategory,
      pinned: taskPinned,
    });
    resetForm();
  };

  const handleSubmitUnknown = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUnknown({
      question: unknownQuestion,
      decideByDate: new Date(unknownDecideBy),
      owner: unknownOwner,
      category: unknownCategory,
      notes: unknownNotes || undefined,
      status: UnknownStatus.Open,
    });
    resetForm();
  };

  const handleSubmitDecision = async (e: React.FormEvent) => {
    e.preventDefault();
    await createDecision({
      decisionText,
      category: decisionCategory,
      why: decisionWhy || undefined,
      date: new Date(),
      followUps: [],
    });
    resetForm();
  };

  const resetForm = () => {
    setIsOpen(false);
    setAddType(null);
    setTaskTitle('');
    setTaskDueDate('');
    setTaskPinned(false);
    setUnknownQuestion('');
    setUnknownDecideBy('');
    setUnknownNotes('');
    setDecisionText('');
    setDecisionWhy('');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 flex items-center justify-center text-2xl z-50"
        aria-label="Quick Add"
      >
        +
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Quick Add</h2>
            <button
              onClick={resetForm}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {!addType ? (
            <div className="space-y-3">
              <button
                onClick={() => setAddType('task')}
                className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 text-left"
              >
                <div className="font-medium">Task</div>
                <div className="text-sm text-gray-600">Add a new task</div>
              </button>
              <button
                onClick={() => setAddType('unknown')}
                className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 text-left"
              >
                <div className="font-medium">Unknown</div>
                <div className="text-sm text-gray-600">Add a question to decide</div>
              </button>
              <button
                onClick={() => setAddType('decision')}
                className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 text-left"
              >
                <div className="font-medium">Decision</div>
                <div className="text-sm text-gray-600">Record a decision made</div>
              </button>
            </div>
          ) : addType === 'task' ? (
            <form onSubmit={handleSubmitTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  required
                  className="w-full px-3 py-2 border rounded-md"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Owner</label>
                <select
                  value={taskOwner}
                  onChange={(e) => setTaskOwner(e.target.value as Owner)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value={Owner.Me}>Me</option>
                  <option value={Owner.Wife}>Wife</option>
                  <option value={Owner.Both}>Both</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Due Date</label>
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={taskCategory}
                  onChange={(e) => setTaskCategory(e.target.value as Category)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  {Object.values(Category).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="pin-task"
                  checked={taskPinned}
                  onChange={(e) => setTaskPinned(e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="pin-task" className="text-sm">Pin to top</label>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAddType(null)}
                  className="flex-1 px-4 py-2 border rounded-md hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Task
                </button>
              </div>
            </form>
          ) : addType === 'unknown' ? (
            <form onSubmit={handleSubmitUnknown} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Question *</label>
                <input
                  type="text"
                  value={unknownQuestion}
                  onChange={(e) => setUnknownQuestion(e.target.value)}
                  required
                  className="w-full px-3 py-2 border rounded-md"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Decide By *</label>
                <input
                  type="date"
                  value={unknownDecideBy}
                  onChange={(e) => setUnknownDecideBy(e.target.value)}
                  required
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Owner</label>
                <select
                  value={unknownOwner}
                  onChange={(e) => setUnknownOwner(e.target.value as Owner)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value={Owner.Me}>Me</option>
                  <option value={Owner.Wife}>Wife</option>
                  <option value={Owner.Both}>Both</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={unknownCategory}
                  onChange={(e) => setUnknownCategory(e.target.value as Category)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  {Object.values(Category).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Notes (optional)</label>
                <textarea
                  value={unknownNotes}
                  onChange={(e) => setUnknownNotes(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAddType(null)}
                  className="flex-1 px-4 py-2 border rounded-md hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Unknown
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmitDecision} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Decision *</label>
                <textarea
                  value={decisionText}
                  onChange={(e) => setDecisionText(e.target.value)}
                  required
                  className="w-full px-3 py-2 border rounded-md"
                  rows={3}
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={decisionCategory}
                  onChange={(e) => setDecisionCategory(e.target.value as Category)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  {Object.values(Category).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Why (optional)</label>
                <textarea
                  value={decisionWhy}
                  onChange={(e) => setDecisionWhy(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                  rows={2}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAddType(null)}
                  className="flex-1 px-4 py-2 border rounded-md hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Decision
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

