import { useState } from 'react';
import type { Task } from '../types/task';
import TaskItem from './TaskItem';

const initialTasks: Task[] = [
  { id: 1, title: 'Instalar Tailwind en el proyecto', done: true },
  { id: 2, title: 'Repasar map y filter', done: false },
  { id: 3, title: 'Hacer los deberes de React', done: false },
];

function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const pendingCount = tasks.filter((task) => !task.done).length;
  const [onlyPending, setOnlyPending] = useState(false);
  const visibleTasks = onlyPending ? tasks.filter((task) => !task.done) : tasks;

  function toggleTask(id: number): void {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }
  function deleteTask(id: number): void {
    setTasks(tasks.filter((task) => task.id !== id));
  }
  return (
    <section>
      <h2>{pendingCount} pendientes</h2>
      <button
        type="button"
        onClick={() => setOnlyPending(!onlyPending)}
        className="rounded-lg bg-white px-3 py-1 text-sm ring-1 ring-slate-300 hover:bg-slate-50"
      >
        {onlyPending ? 'Ver todas' : 'Solo pendientes'}
      </button>
      <ul className="space-y-2">
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
        ))}
      </ul>
    </section>
  );
}

export default TaskBoard;
