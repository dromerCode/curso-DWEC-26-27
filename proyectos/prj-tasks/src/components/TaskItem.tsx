import type { Task } from '../types/task';

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between rounded-lg bg-white px-4 py-3 ring-1 ring-slate-200">
      <label className="flex items-center gap-3">
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span className={task.done ? 'text-slate-400 line-through' : ''}>{task.title}</span>
      </label>
      <button type="button" className="text-rose-700" onClick={() => onDelete(task.id)}>
        Borrar
      </button>
    </li>
  );
}

export default TaskItem;
