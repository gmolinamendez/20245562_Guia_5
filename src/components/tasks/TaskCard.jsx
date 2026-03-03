import { Link } from 'react-router-dom';
import { updateTask, deleteTask } from '../../services/taskService';
import { CATEGORIES } from '../../utils/constants';
import { getDueDateLabel, isOverdue } from '../../utils/dateHelpers';

export default function TaskCard({ task }) {
  const category = CATEGORIES.find(c => c.id === task.category);

  const handleToggleComplete = async (e) => {
    e.preventDefault(); // Evitar que el Link navegue
    await updateTask(task.id, { completed: !task.completed });
  };

  const handleDelete = async (e) => {
    e.preventDefault(); // Evitar que el Link navegue
    const ok = window.confirm('¿Seguro que deseas eliminar esta tarea?');
    if (!ok) return;
    await deleteTask(task.id);
  };

  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <Link to={`/tasks/${task.id}`} className="block">
      <div
        className={`card hover:shadow-lg transition-shadow ${
          task.completed ? 'opacity-60' : ''
        } ${overdue ? 'border border-red-500' : ''}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold truncate">{task.title}</h3>

            {task.description ? (
              <p className="text-gray-600 mt-1 line-clamp-2">
                {task.description}
              </p>
            ) : null}
          </div>

          <span
            className={`shrink-0 px-2 py-1 rounded-full text-xs font-medium bg-${category?.color}-100 text-${category?.color}-800`}
          >
            {category?.label || 'Sin categoría'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <div className="text-sm text-gray-700">
            <span className="font-medium">Vence:</span>{' '}
            {getDueDateLabel(task.dueDate)}
            <span className="mx-2">•</span>
            <span className={task.completed ? 'text-green-700' : 'text-yellow-700'}>
              {task.completed ? 'Completada' : 'Pendiente'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleComplete}
              className="btn-secondary text-sm"
              type="button"
            >
              {task.completed ? 'Marcar pendiente' : 'Marcar completada'}
            </button>

            <button
              onClick={handleDelete}
              className="btn-danger text-sm"
              type="button"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}