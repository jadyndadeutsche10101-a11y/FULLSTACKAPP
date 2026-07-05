import { AlertTriangle, CalendarDays, CheckCircle2, Edit3, Filter, Plus, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getProjects } from '../api/projectApi.js';
import { createTask, deleteTask, getTasks, updateTask } from '../api/taskApi.js';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Input from '../components/ui/Input.jsx';
import Loader from '../components/ui/Loader.jsx';
import Modal from '../components/ui/Modal.jsx';

const blankTask = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  deadline: '',
  project: ''
};

function badgeTone(value) {
  if (value === 'Completed' || value === 'Low') return 'green';
  if (value === 'In Progress' || value === 'Medium') return 'blue';
  return value === 'High' ? 'red' : 'amber';
}

function formatDate(date) {
  if (!date) return 'No deadline';
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date));
}

function toDateInput(date) {
  if (!date) return '';
  return new Date(date).toISOString().slice(0, 10);
}

function isOverdue(task) {
  if (!task.deadline || task.status === 'Completed') return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(task.deadline) < today;
}

function cleanTaskPayload(formData) {
  return {
    title: formData.title.trim(),
    description: formData.description.trim(),
    priority: formData.priority,
    status: formData.status,
    project: formData.project,
    ...(formData.deadline ? { deadline: formData.deadline } : {})
  };
}

function projectName(task) {
  return task.project?.title || 'No project';
}

function TaskForm({ formData, isSaving, onChange, onSubmit, projects }) {
  return (
    <form id="task-form" className="space-y-4" onSubmit={onSubmit}>
      <Input label="Task title" name="title" value={formData.title} onChange={onChange} required />
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onChange}
          rows={4}
          className="w-full rounded-md border border-slate-200 bg-white/90 px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-ocean focus:ring-4 focus:ring-blue-100"
        />
      </div>
      <label className="space-y-2 text-sm font-semibold text-slate-700">
        <span>Project</span>
        <select name="project" value={formData.project} onChange={onChange} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm" required>
          <option value="">Select project</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>{project.title}</option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          <span>Priority</span>
          <select name="priority" value={formData.priority} onChange={onChange} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          <span>Status</span>
          <select name="status" value={formData.status} onChange={onChange} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm">
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>
      </div>
      <Input label="Deadline" name="deadline" type="date" value={formData.deadline} onChange={onChange} />
      <Button className="hidden" isLoading={isSaving} type="submit">Save</Button>
    </form>
  );
}

function StatusSelect({ task, onChange, updatingTaskId }) {
  return (
    <select
      aria-label={`Update status for ${task.title}`}
      className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm"
      disabled={updatingTaskId === task._id}
      value={task.status}
      onChange={(event) => onChange(task, event.target.value)}
    >
      <option>Pending</option>
      <option>In Progress</option>
      <option>Completed</option>
    </select>
  );
}

function TaskBadges({ task }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge tone={badgeTone(task.priority)}>{task.priority}</Badge>
      <Badge tone={badgeTone(task.status)}>{task.status}</Badge>
      {isOverdue(task) ? (
        <Badge tone="red" className="gap-1">
          <AlertTriangle size={12} /> Overdue
        </Badge>
      ) : null}
    </div>
  );
}

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', project: '', sort: 'deadline' });
  const [formData, setFormData] = useState(blankTask);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [updatingTaskId, setUpdatingTaskId] = useState('');
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const taskParams = {
        sort: filters.sort,
        ...(filters.status ? { status: filters.status } : {}),
        ...(filters.priority ? { priority: filters.priority } : {}),
        ...(filters.project ? { project: filters.project } : {})
      };
      const [taskResponse, projectResponse] = await Promise.all([getTasks(taskParams), getProjects({ sort: 'title' })]);
      setTasks(taskResponse.data || []);
      setProjects(projectResponse.data || []);
    } catch (apiError) {
      const message = apiError.response?.data?.message || 'Unable to load tasks';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [filters.priority, filters.project, filters.sort, filters.status]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const visibleTasks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    // Status, priority, project, and deadline sorting are handled by the API; title search stays client-side for instant filtering.
    const titleMatches = query ? tasks.filter((task) => task.title.toLowerCase().includes(query)) : tasks;

    // Keep no-deadline tasks at the bottom when sorting by deadline so due work remains easy to scan.
    if (filters.sort === 'deadline') {
      return [...titleMatches].sort((a, b) => {
        if (!a.deadline && !b.deadline) return 0;
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      });
    }

    return titleMatches;
  }, [filters.search, filters.sort, tasks]);

  function openCreateModal() {
    setEditingTask(null);
    setFormData({ ...blankTask, project: projects[0]?._id || '' });
    setIsModalOpen(true);
  }

  function openEditModal(task) {
    setEditingTask(task);
    setFormData({
      title: task.title || '',
      description: task.description || '',
      priority: task.priority || 'Medium',
      status: task.status || 'Pending',
      deadline: toDateInput(task.deadline),
      project: task.project?._id || task.project || ''
    });
    setIsModalOpen(true);
  }

  function updateForm(event) {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);

    try {
      if (editingTask) {
        await updateTask(editingTask._id, cleanTaskPayload(formData));
        toast.success('Task updated');
      } else {
        await createTask(cleanTaskPayload(formData));
        toast.success('Task created');
      }

      setIsModalOpen(false);
      await loadTasks();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to save task');
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDeleteTask() {
    if (!taskToDelete) return;
    setIsDeleting(true);

    try {
      await deleteTask(taskToDelete._id);
      toast.success('Task deleted');
      setTaskToDelete(null);
      await loadTasks();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to delete task');
    } finally {
      setIsDeleting(false);
    }
  }

  async function updateTaskStatus(task, status) {
    setUpdatingTaskId(task._id);

    try {
      await updateTask(task._id, { status });
      toast.success('Task status updated');
      await loadTasks();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to update status');
    } finally {
      setUpdatingTaskId('');
    }
  }

  return (
    <DashboardLayout eyebrow="Task board" title="Tasks" actions={<Button icon={Plus} onClick={openCreateModal} disabled={!projects.length}>New Task</Button>}>
      <Card className="mb-6">
        <div className="grid gap-3 xl:grid-cols-[1fr_11rem_11rem_13rem_11rem_auto]">
          <Input
            label="Search tasks"
            name="search"
            placeholder="Search by task title"
            value={filters.search}
            onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
            leftIcon={Search}
          />
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            <span>Status</span>
            <select className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm" value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}>
              <option value="">All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            <span>Priority</span>
            <select className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm" value={filters.priority} onChange={(event) => setFilters((current) => ({ ...current, priority: event.target.value }))}>
              <option value="">All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            <span>Project</span>
            <select className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm" value={filters.project} onChange={(event) => setFilters((current) => ({ ...current, project: event.target.value }))}>
              <option value="">All projects</option>
              {projects.map((project) => (
                <option key={project._id} value={project._id}>{project.title}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            <span>Sort</span>
            <select className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm" value={filters.sort} onChange={(event) => setFilters((current) => ({ ...current, sort: event.target.value }))}>
              <option value="deadline">Deadline first</option>
              <option value="-createdAt">Newest</option>
              <option value="priority">Priority</option>
            </select>
          </label>
          <Button icon={Filter} variant="secondary" className="mt-auto" onClick={loadTasks}>Apply</Button>
        </div>
      </Card>

      {isLoading ? <Loader label="Loading tasks" /> : null}
      {!isLoading && error ? <Card className="border-red-200 bg-red-50 text-red-700">{error}</Card> : null}
      {!isLoading && !error && !projects.length ? (
        <EmptyState title="Create a project first" description="Tasks need to belong to a project. Add a project before creating your first task." />
      ) : null}
      {!isLoading && !error && projects.length && !visibleTasks.length ? (
        <EmptyState title="No tasks found" description="Create a task or adjust your filters to see work items here." actionLabel="Create Task" onAction={openCreateModal} />
      ) : null}

      {!isLoading && !error && visibleTasks.length ? (
        <>
          <Card className="hidden overflow-hidden p-0 lg:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Task</th>
                    <th className="px-5 py-4">Project</th>
                    <th className="px-5 py-4">Priority</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Deadline</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleTasks.map((task) => (
                    <tr key={task._id} className={isOverdue(task) ? 'bg-red-50/70' : 'bg-white'}>
                      <td className="px-5 py-4 align-top">
                        <p className="font-semibold text-slate-950">{task.title}</p>
                        {task.description ? <p className="mt-1 line-clamp-2 max-w-md text-sm leading-6 text-slate-500">{task.description}</p> : null}
                      </td>
                      <td className="px-5 py-4 align-top text-sm font-medium text-slate-600">{projectName(task)}</td>
                      <td className="px-5 py-4 align-top">
                        <Badge tone={badgeTone(task.priority)}>{task.priority}</Badge>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <StatusSelect task={task} onChange={updateTaskStatus} updatingTaskId={updatingTaskId} />
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex flex-col gap-2">
                          <span className="text-sm font-semibold text-slate-700">{formatDate(task.deadline)}</span>
                          {isOverdue(task) ? <Badge tone="red">Overdue</Badge> : null}
                        </div>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex justify-end gap-2">
                          <Button aria-label={`Edit ${task.title}`} icon={Edit3} size="sm" variant="ghost" onClick={() => openEditModal(task)} />
                          <Button aria-label={`Delete ${task.title}`} icon={Trash2} size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => setTaskToDelete(task)} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <section className="space-y-3 lg:hidden">
            {visibleTasks.map((task) => (
              <Card key={task._id} className={isOverdue(task) ? 'border-red-200 bg-red-50/80 p-4' : 'p-4'}>
                <div className="flex items-start gap-3">
                  <div className={['grid h-10 w-10 shrink-0 place-items-center rounded-md', isOverdue(task) ? 'bg-red-100 text-red-600' : 'bg-emerald-50 text-leaf'].join(' ')}>
                    {isOverdue(task) ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-bold text-slate-950">{task.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">{projectName(task)}</p>
                    {task.description ? <p className="mt-2 text-sm leading-6 text-slate-600">{task.description}</p> : null}
                    <div className="mt-3">
                      <TaskBadges task={task} />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <CalendarDays size={16} />
                      <span>{formatDate(task.deadline)}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <StatusSelect task={task} onChange={updateTaskStatus} updatingTaskId={updatingTaskId} />
                      <Button aria-label={`Edit ${task.title}`} icon={Edit3} size="sm" variant="secondary" onClick={() => openEditModal(task)} />
                      <Button aria-label={`Delete ${task.title}`} icon={Trash2} size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => setTaskToDelete(task)} />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </section>
        </>
      ) : null}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? 'Edit task' : 'Create task'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button form="task-form" isLoading={isSaving} type="submit">{editingTask ? 'Save Changes' : 'Create Task'}</Button>
          </>
        }
      >
        <TaskForm formData={formData} isSaving={isSaving} onChange={updateForm} onSubmit={handleSubmit} projects={projects} />
      </Modal>

      <Modal
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        title="Delete task"
        footer={
          <>
            <Button variant="secondary" onClick={() => setTaskToDelete(null)}>Cancel</Button>
            <Button className="bg-red-600 hover:bg-red-700" isLoading={isDeleting} onClick={confirmDeleteTask}>Delete Task</Button>
          </>
        }
      >
        <p className="leading-7 text-slate-600">
          This will permanently delete <span className="font-semibold text-slate-950">{taskToDelete?.title}</span>.
        </p>
      </Modal>
    </DashboardLayout>
  );
}

