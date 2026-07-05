import { Link } from 'react-router-dom';
import { Edit3, Filter, FolderKanban, Plus, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { createProject, deleteProject, getProjects, updateProject } from '../api/projectApi.js';
import { getTasks } from '../api/taskApi.js';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Input from '../components/ui/Input.jsx';
import Loader from '../components/ui/Loader.jsx';
import Modal from '../components/ui/Modal.jsx';

const blankProject = {
  title: '',
  description: '',
  category: 'Web Development',
  status: 'Not Started',
  deadline: ''
};

function statusTone(status) {
  if (status === 'Completed') return 'green';
  if (status === 'In Progress') return 'blue';
  return 'amber';
}

function formatDate(date) {
  if (!date) return 'No deadline';
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date));
}

function toDateInput(date) {
  if (!date) return '';
  return new Date(date).toISOString().slice(0, 10);
}

function cleanProjectPayload(formData) {
  return {
    title: formData.title.trim(),
    description: formData.description.trim(),
    category: formData.category,
    status: formData.status,
    ...(formData.deadline ? { deadline: formData.deadline } : {})
  };
}

function ProjectForm({ formData, onChange, onSubmit, isSaving }) {
  return (
    <form id="project-form" className="space-y-4" onSubmit={onSubmit}>
      <Input label="Project title" name="title" value={formData.title} onChange={onChange} required />
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onChange}
          rows={4}
          className="w-full rounded-md border border-slate-200 bg-white/90 px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-ocean focus:ring-4 focus:ring-blue-100"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          <span>Category</span>
          <select name="category" value={formData.category} onChange={onChange} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm">
            {['Web Development', 'Research', 'Design', 'Coursework', 'Other'].map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          <span>Status</span>
          <select name="status" value={formData.status} onChange={onChange} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm">
            {['Not Started', 'In Progress', 'Completed'].map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
      </div>
      <Input label="Deadline" name="deadline" type="date" value={formData.deadline} onChange={onChange} />
      <Button className="hidden" isLoading={isSaving} type="submit">Save</Button>
    </form>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', sort: 'deadline' });
  const [formData, setFormData] = useState(blankProject);
  const [editingProject, setEditingProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  const loadProjects = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const params = {
        sort: filters.sort,
        ...(filters.search ? { search: filters.search } : {}),
        ...(filters.status ? { status: filters.status } : {})
      };
      const [projectResponse, taskResponse] = await Promise.all([getProjects(params), getTasks()]);
      setProjects(projectResponse.data || []);
      setTasks(taskResponse.data || []);
    } catch (apiError) {
      const message = apiError.response?.data?.message || 'Unable to load projects';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [filters.search, filters.sort, filters.status]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const taskProgressByProject = useMemo(() => {
    return tasks.reduce((progressMap, task) => {
      const projectId = task.project?._id || task.project;
      if (!projectId) return progressMap;

      const current = progressMap[projectId] || { total: 0, completed: 0 };
      current.total += 1;
      if (task.status === 'Completed') current.completed += 1;
      progressMap[projectId] = current;
      return progressMap;
    }, {});
  }, [tasks]);

  function openCreateModal() {
    setEditingProject(null);
    setFormData(blankProject);
    setIsModalOpen(true);
  }

  function openEditModal(project) {
    setEditingProject(project);
    setFormData({
      title: project.title || '',
      description: project.description || '',
      category: project.category || 'Other',
      status: project.status || 'Not Started',
      deadline: toDateInput(project.deadline)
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
      if (editingProject) {
        await updateProject(editingProject._id, cleanProjectPayload(formData));
        toast.success('Project updated');
      } else {
        await createProject(cleanProjectPayload(formData));
        toast.success('Project created');
      }

      setIsModalOpen(false);
      await loadProjects();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to save project');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(project) {
    setProjectToDelete(project);
  }

  async function confirmDeleteProject() {
    if (!projectToDelete) return;

    setIsDeleting(true);

    try {
      await deleteProject(projectToDelete._id);
      toast.success('Project deleted');
      setProjectToDelete(null);
      await loadProjects();
    } catch (apiError) {
      toast.error(apiError.response?.data?.message || 'Unable to delete project');
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <DashboardLayout eyebrow="Project workspace" title="Projects" actions={<Button icon={Plus} onClick={openCreateModal}>New Project</Button>}>
      <Card className="mb-6">
        <div className="grid gap-3 lg:grid-cols-[1fr_12rem_12rem_auto]">
          <Input
            label="Search projects"
            name="search"
            placeholder="Search by title or description"
            value={filters.search}
            onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
            leftIcon={Search}
          />
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            <span>Status</span>
            <select
              className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
              value={filters.status}
              onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
            >
              <option value="">All</option>
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            <span>Sort</span>
            <select
              className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
              value={filters.sort}
              onChange={(event) => setFilters((current) => ({ ...current, sort: event.target.value }))}
            >
              <option value="deadline">Deadline first</option>
              <option value="-createdAt">Newest</option>
              <option value="title">Title</option>
            </select>
          </label>
          <Button icon={Filter} variant="secondary" className="mt-auto" onClick={loadProjects}>Apply</Button>
        </div>
      </Card>

      {isLoading ? <Loader label="Loading projects" /> : null}
      {!isLoading && error ? <Card className="border-red-200 bg-red-50 text-red-700">{error}</Card> : null}
      {!isLoading && !error && !projects.length ? (
        <EmptyState title="No projects found" description="Create a project or adjust your filters to see academic work here." actionLabel="Create Project" onAction={openCreateModal} />
      ) : null}

      {!isLoading && !error && projects.length ? (
        <section className="grid gap-4 lg:grid-cols-3">
          {projects.map((project) => {
            const progress = taskProgressByProject[project._id] || { total: 0, completed: 0 };
            const percent = progress.total ? Math.round((progress.completed / progress.total) * 100) : 0;

            return (
              <Card key={project._id} interactive>
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-md bg-blue-50 text-ocean">
                    <FolderKanban size={22} />
                  </div>
                  <Badge tone={statusTone(project.status)}>{project.status}</Badge>
                </div>
                <h2 className="mt-5 text-xl font-bold text-slate-950">{project.title}</h2>
                <p className="mt-2 text-sm font-medium text-slate-500">{project.category}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{project.description || 'No description yet.'}</p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-ocean" style={{ width: `${percent}%` }} />
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 text-sm text-slate-600">
                  <span>{percent}% complete</span>
                  <span>{formatDate(project.deadline)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-600">
                  <span>{progress.total} tasks</span>
                  <span>{progress.completed} done</span>
                </div>
                <div className="mt-5 grid grid-cols-[1fr_auto_auto] gap-2">
                  <Button as={Link} to={`/projects/${project._id}`} variant="secondary">
                    Details
                  </Button>
                  <Button aria-label={`Edit ${project.title}`} icon={Edit3} variant="ghost" onClick={() => openEditModal(project)} />
                  <Button aria-label={`Delete ${project.title}`} icon={Trash2} variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => handleDelete(project)} />
                </div>
              </Card>
            );
          })}
        </section>
      ) : null}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? 'Edit project' : 'Create project'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button form="project-form" isLoading={isSaving} type="submit">{editingProject ? 'Save Changes' : 'Create Project'}</Button>
          </>
        }
      >
        <ProjectForm formData={formData} onChange={updateForm} onSubmit={handleSubmit} isSaving={isSaving} />
      </Modal>

      <Modal
        isOpen={Boolean(projectToDelete)}
        onClose={() => setProjectToDelete(null)}
        title="Delete project"
        footer={
          <>
            <Button variant="secondary" onClick={() => setProjectToDelete(null)}>Cancel</Button>
            <Button className="bg-red-600 hover:bg-red-700" isLoading={isDeleting} onClick={confirmDeleteProject}>Delete Project</Button>
          </>
        }
      >
        <p className="leading-7 text-slate-600">
          This will permanently delete <span className="font-semibold text-slate-950">{projectToDelete?.title}</span> plus its related tasks and notes.
        </p>
      </Modal>
    </DashboardLayout>
  );
}
