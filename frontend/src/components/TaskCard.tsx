'use client';

import { Task } from '@/types';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const priorityColors: Record<string, string> = {
  low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  high: 'text-red-400 bg-red-400/10 border-red-400/20',
};

const statusColors: Record<string, string> = {
  pending: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
  in_progress: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  completed: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'completed') return false;
  return new Date(task.dueDate) < new Date();
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }: TaskCardProps) {
  const overdue = isOverdue(task);

  return (
    <div className={`bg-[#1a1d27] border rounded-xl p-4 flex gap-3 transition hover:border-[#3a3d4e] ${overdue ? 'border-red-500/40' : 'border-[#2a2d3e]'}`}>
      {/* Toggle button */}
      <button
        onClick={() => onToggle(task.id)}
        className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 transition flex items-center justify-center ${
          task.status === 'completed'
            ? 'bg-emerald-500 border-emerald-500'
            : 'border-gray-500 hover:border-indigo-400'
        }`}
        title="Toggle complete"
      >
        {task.status === 'completed' && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start gap-2 mb-1">
          <h3 className={`font-medium text-sm leading-snug ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-white'}`}>
            {task.title}
          </h3>
          {overdue && (
            <span className="text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-1.5 py-0.5 rounded-full">
              Overdue
            </span>
          )}
        </div>

        {task.description && (
          <p className="text-xs text-gray-400 mb-2 line-clamp-2">{task.description}</p>
        )}

        <div className="flex flex-wrap gap-1.5 items-center">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusColors[task.status]}`}>
            {statusLabels[task.status]}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border capitalize ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
          {task.dueDate && (
            <span className={`text-xs ${overdue ? 'text-red-400' : 'text-gray-500'}`}>
              Due {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-1 flex-shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-[#2a2d3e] rounded-lg transition"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
