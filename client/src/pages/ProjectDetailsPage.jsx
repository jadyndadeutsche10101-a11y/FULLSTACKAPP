import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, CheckCircle2, NotebookPen, Plus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getProjectById } from '../api/projectApi.js';
import { createProjectNote, deleteNote, getProjectNotes } from '../api/noteApi.js';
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
  deadline: ''
};

function formatDate(date) {
  if (!date) return 'No deadline';
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date));
}

function daysUntil(date) {
  if (!date) return 'N/A';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = new Date(date).getTime() - today.getTime();
  return Math.max(0, Math.ceil(diff / 86400000));
}

function statusTone(status) {
  if (status === 'Completed') return 'green';
  if (status === 'In Progress') return 'blue';
  return 'amber';
}

function priorityTone(priority) {
  if (priority === 'High') return 'red';
  if (priority === 'Medium') return 'blue';
  return 'green';
}

function cleanTaskPayload(formData, projectId) {
  return {
    title: formData.title.trim(),
    description: formData.description.trim(),
    priority: formData.priority,
    status: formData.status,
    project: projectId,
    ...(formData.deadline ? { deadline: formData.deadline } : {})
  };
}

function TaskForm({ formData, isSaving, onChange, onSubmit }) {
  return (
    <form id="project-task-form" className="space-y-4" onSubmit={onSubmit}>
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

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [taskFormData, setTaskFormData] = useState(blankTask);
  const [noteContent, setNoteContent] = useState('');
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingTask, setIsSavingTask] = useState(false);
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [isDeletingTask, setIsDeletingTask] = useState(false);
  const [updatingTaskId, setUpdatingTaskId] = useState('');
  const [error, setError] = useState('');

  const loadProjectDetails = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const [projectResponse, taskResponse, noteResponse] = await Promise.all([
        getProjectById(id),
        getTasks({ project: id, sort: 'deadline' }),
        getProjectNotes(id)
      ]);

      setProject(projectResponse.data);
      setTasks(taskResponse.data || []);
      setNotes(noteResponse.data || []);
    } catch (apiError) {
      const message = apiError.response?.data?.message || 'Unable to load project';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProjectDetails();
  }, [loadProjectDetails]);

  const completedTasks = useMemo(() => tasks.filter((task) => task.status === 'Completed').length, [tasks]);
  const progress = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;

  function updateTaskForm(event) {
    setTaskFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleCreateTask(event) {
    event.preventDefault();
    setIsSavingTask(true);

    try {
      await createTask(cleanTaskPayload(taskFormData, id));
      toast.success('Task created');
      setTaskFormData(blankTask);
      setIsTaskModalOpen(false);
      await loadProjectDetails();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to create task');
    } finally {
      setIsSavingTask(false);
    }
  }

  async function handleStatusChange(task, status) {
    setUpdatingTaskId(task._id);

    try {
      await updateTask(task._id, { status });
      toast.success('Task status updated');
      await loadProjectDetails();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to update status');
    } finally {
      setUpdatingTaskId('');
    }
  }

  async function confirmDeleteTask() {
    if (!taskToDelete) return;
    setIsDeletingTask(true);

    try {
      await deleteTask(taskToDelete._id);
      toast.success('Task deleted');
      setTaskToDelete(null);
      await loadProjectDetails();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to delete task');
    } finally {
      setIsDeletingTask(false);
    }
  }

  async function handleCreateNote(event) {
    event.preventDefault();
    if (!noteContent.trim()) return;

    setIsSavingNote(true);

    try {
      await createProjectNote(id, { content: noteContent });
      toast.success('Note added');
      setNoteContent('');
      await loadProjectDetails();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to add note');
    } finally {
      setIsSavingNote(false);
    }
  }

  async function handleDeleteNote(noteId) {
    try {
      await deleteNote(noteId);
      toast.success('Note deleted');
      await loadProjectDetails();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to delete note');
    }
  }

  return (
    <DashboardLayout
      eyebrow={project?.category || 'Project details'}
      title={project?.title || 'Project'}
      actions={
        <div className="flex flex-wrap gap-3">
          <Button as={Link} to="/projects" icon={ArrowLeft} variant="secondary">Back</Button>
          <Button icon={Plus} onClick={() => setIsTaskModalOpen(true)} disabled={!project}>Add Task</Button>
        </div>
      }
    >
      {isLoading ? <Loader label="Loading project workspace" /> : null}
      {!isLoading && error ? <Card className="border-red-200 bg-red-50 text-red-700">{error}</Card> : null}

      {!isLoading && !error && project ? (
        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <Card>
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone={statusTone(project.status)}>{project.status}</Badge>
                <Badge tone="slate">{formatDate(project.deadline)}</Badge>
                <Badge tone="blue">{project.category}</Badge>
              </div>
              <p className="mt-5 max-w-3xl leading-8 text-slate-600">{project.description || 'No project description yet.'}</p>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>Project progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-3 rounded-full bg-ocean" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Tasks', value: tasks.length, icon: CheckCircle2 },
                  { label: 'Completed', value: completedTasks, icon: NotebookPen },
                  { label: 'Days left', value: daysUntil(project.deadline), icon: CalendarDays }
                ].map((item) => (
                  <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <item.icon className="text-ocean" size={22} />
                    <p className="mt-4 text-2xl font-bold text-slate-950">{item.value}</p>
                    <p className="mt-1 text-sm font-medium text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Project tasks</h2>
                  <p className="text-sm text-slate-500">Create tasks, update status, and clear completed work.</p>
                </div>
                <Button icon={Plus} size="sm" onClick={() => setIsTaskModalOpen(true)}>Task</Button>
              </div>

              {tasks.length ? (
                <div className="mt-5 space-y-3">
                  {tasks.map((task) => (
                    <div key={task._id} className="rounded-md border border-slate-200 bg-white p-4">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <p className="font-semibold text-slate-950">{task.title}</p>
                          {task.description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{task.description}</p> : null}
                          <div className="mt-3 flex flex-wrap gap-2">
                            <Badge tone={priorityTone(task.priority)}>{task.priority}</Badge>
                            <Badge tone={statusTone(task.status)}>{task.status}</Badge>
                            <Badge tone="slate">{formatDate(task.deadline)}</Badge>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Update status for ${task.title}`}
                            className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700"
                            disabled={updatingTaskId === task._id}
                            value={task.status}
                            onChange={(event) => handleStatusChange(task, event.target.value)}
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </select>
                          <Button
                            aria-label={`Delete ${task.title}`}
                            icon={Trash2}
                            size="sm"
                            variant="ghost"
                            className="text-red-600 hover:bg-red-50 hover:text-red-700"
                            onClick={() => setTaskToDelete(task)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState className="mt-5" title="No tasks yet" description="Add a task to start tracking this project's progress." actionLabel="Add Task" onAction={() => setIsTaskModalOpen(true)} />
              )}
            </Card>
          </div>

          <aside className="space-y-6">
            <Card>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Notes</h2>
                  <p className="text-sm text-slate-500">Capture reminders and academic context.</p>
                </div>
                <NotebookPen size={22} className="text-ocean" />
              </div>

              <form className="mt-5 space-y-3" onSubmit={handleCreateNote}>
                <textarea
                  aria-label="Project note"
                  className="w-full rounded-md border border-slate-200 bg-white/90 px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-ocean focus:ring-4 focus:ring-blue-100"
                  rows={4}
                  placeholder="Add a project note..."
                  value={noteContent}
                  onChange={(event) => setNoteContent(event.target.value)}
                />
                <Button className="w-full" isLoading={isSavingNote} type="submit">Add Note</Button>
              </form>

              {notes.length ? (
                <div className="mt-5 space-y-3">
                  {notes.map((note) => (
                    <div key={note._id} className="rounded-md border border-slate-200 bg-white p-4">
                      <p className="text-sm leading-6 text-slate-700">{note.content}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">{formatDate(note.createdAt)}</span>
                        <Button
                          aria-label="Delete note"
                          icon={Trash2}
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={() => handleDeleteNote(note._id)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState className="mt-5" icon={NotebookPen} title="No notes yet" description="Add notes to preserve project decisions and submission reminders." />
              )}
            </Card>
          </aside>
        </div>
      ) : null}

      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Create project task"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsTaskModalOpen(false)}>Cancel</Button>
            <Button form="project-task-form" isLoading={isSavingTask} type="submit">Create Task</Button>
          </>
        }
      >
        <TaskForm formData={taskFormData} isSaving={isSavingTask} onChange={updateTaskForm} onSubmit={handleCreateTask} />
      </Modal>

      <Modal
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        title="Delete task"
        footer={
          <>
            <Button variant="secondary" onClick={() => setTaskToDelete(null)}>Cancel</Button>
            <Button className="bg-red-600 hover:bg-red-700" isLoading={isDeletingTask} onClick={confirmDeleteTask}>Delete Task</Button>
          </>
        }
      >
        <p className="leading-7 text-slate-600">
          This will permanently delete <span className="font-semibold text-slate-950">{taskToDelete?.title}</span> from this project.
        </p>
      </Modal>
    </DashboardLayout>
  );
}
