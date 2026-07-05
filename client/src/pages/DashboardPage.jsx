import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  FolderKanban,
  Plus,
  Target,
  TrendingUp
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { getProjects } from '../api/projectApi.js';
import { getTasks, getTaskSummaryStats } from '../api/taskApi.js';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

const chartColors = ['#F59E0B', '#1D72B8', '#2E9D67'];

function formatDate(date) {
  if (!date) return 'No deadline';

  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(date));
}

function getProjectTitle(task) {
  return task.project?.title || 'Unassigned project';
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card key={index}>
            <div className="animate-pulse">
              <div className="h-4 w-28 rounded bg-slate-200" />
              <div className="mt-5 h-8 w-16 rounded bg-slate-200" />
              <div className="mt-5 h-6 w-24 rounded-full bg-slate-200" />
            </div>
          </Card>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="h-80 animate-pulse bg-white/75" />
        <Card className="h-80 animate-pulse bg-white/75" />
      </section>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      setIsLoading(true);
      setError('');

      try {
        const [projectResponse, statsResponse, taskResponse] = await Promise.all([
          getProjects({ sort: '-createdAt' }),
          getTaskSummaryStats(),
          getTasks({ sort: '-createdAt' })
        ]);

        if (isMounted) {
          setProjects(projectResponse.data || []);
          setStats(statsResponse.data || {});
          setTasks(taskResponse.data || []);
        }
      } catch (apiError) {
        if (isMounted) {
          const message = apiError.response?.data?.message || 'Unable to load dashboard data';
          setError(message);
          toast.error(message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  const totalTasks = stats?.total ?? tasks.length;
  const completedTasks = stats?.completed ?? tasks.filter((task) => task.status === 'Completed').length;
  const pendingTasks = stats?.pending ?? tasks.filter((task) => task.status === 'Pending').length;
  const inProgressTasks = stats?.inProgress ?? tasks.filter((task) => task.status === 'In Progress').length;
  const highPriorityTasks = stats?.highPriority ?? tasks.filter((task) => task.priority === 'High').length;
  const completionRate = stats?.completionRate ?? (totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0);

  const statCards = useMemo(
    () => [
      { label: 'Total projects', value: projects.length, icon: FolderKanban, tone: 'blue', helper: 'Active academic workspaces' },
      { label: 'Total tasks', value: totalTasks, icon: ClipboardList, tone: 'slate', helper: 'Across all projects' },
      { label: 'Completed tasks', value: completedTasks, icon: CheckCircle2, tone: 'green', helper: 'Finished deliverables' },
      { label: 'Pending tasks', value: pendingTasks, icon: CircleDashed, tone: 'amber', helper: 'Waiting to begin' },
      { label: 'High priority', value: highPriorityTasks, icon: AlertTriangle, tone: 'red', helper: 'Needs attention soon' },
      { label: 'Completion', value: `${completionRate}%`, icon: TrendingUp, tone: 'green', helper: 'Task completion rate' }
    ],
    [completedTasks, completionRate, highPriorityTasks, pendingTasks, projects.length, totalTasks]
  );

  const chartData = useMemo(
    () => [
      { name: 'Pending', value: pendingTasks },
      { name: 'In Progress', value: inProgressTasks },
      { name: 'Completed', value: completedTasks }
    ],
    [completedTasks, inProgressTasks, pendingTasks]
  );

  // Recharts expects a compact data series, so task counts are normalized once here.
  const hasChartData = chartData.some((item) => item.value > 0);

  const upcomingDeadlines = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Combine task and project deadlines so the dashboard catches both submission and work-item risk.
    const taskDeadlines = tasks
      .filter((task) => task.deadline)
      .map((task) => ({
        id: task._id,
        type: 'Task',
        title: task.title,
        context: getProjectTitle(task),
        date: task.deadline,
        priority: task.priority
      }));

    const projectDeadlines = projects
      .filter((project) => project.deadline)
      .map((project) => ({
        id: project._id,
        type: 'Project',
        title: project.title,
        context: project.category,
        date: project.deadline,
        priority: project.status
      }));

    return [...taskDeadlines, ...projectDeadlines]
      .filter((item) => new Date(item.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 5);
  }, [projects, tasks]);

  const recentProjects = useMemo(() => projects.slice(0, 5), [projects]);
  const recentTasks = useMemo(() => tasks.slice(0, 5), [tasks]);
  const hasAnyData = projects.length > 0 || tasks.length > 0;

  return (
    <DashboardLayout
      eyebrow="Academic command center"
      title="Dashboard"
      actions={
        <div className="flex flex-wrap gap-3">
          <Button as={Link} to="/projects" icon={Plus}>
            New Project
          </Button>
          <Button as={Link} to="/tasks" icon={Target} variant="secondary">
            Manage Tasks
          </Button>
        </div>
      }
    >
      {isLoading ? <DashboardSkeleton /> : null}

      {!isLoading && error ? (
        <Card className="border-red-200 bg-red-50 text-red-700">
          <p className="font-semibold">{error}</p>
          <p className="mt-1 text-sm">Check that the backend server and MongoDB are running, then refresh the page.</p>
        </Card>
      ) : null}

      {!isLoading && !error && !hasAnyData ? (
        <EmptyState
          title="Your academic dashboard is ready"
          description="Create your first project and add tasks to unlock statistics, deadline tracking, charts, and recent activity."
          actionLabel="Create Project"
          onAction={() => navigate('/projects')}
        />
      ) : null}

      {!isLoading && !error && hasAnyData ? (
        <div className="space-y-6">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {statCards.map((stat) => (
              <Card key={stat.label} interactive>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="mt-3 text-3xl font-bold text-slate-950">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-500">{stat.helper}</p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-md bg-blue-50 text-ocean">
                    <stat.icon size={22} />
                  </div>
                </div>
                <Badge tone={stat.tone} className="mt-5">
                  Live API data
                </Badge>
              </Card>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <Card>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Task status chart</h2>
                  <p className="text-sm text-slate-500">Distribution of current task progress</p>
                </div>
                <Badge tone="green">{completionRate}% complete</Badge>
              </div>

              {hasChartData ? (
                <div className="mt-4 h-72 min-h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={64} outerRadius={98} paddingAngle={4} stroke="#ffffff" strokeWidth={4}>
                        {chartData.map((entry, index) => (
                          <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 18px 40px rgba(15, 23, 42, 0.12)' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState className="mt-5" title="No task status data" description="Add tasks to generate a live status chart." />
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {chartData.map((item, index) => (
                  <div key={item.name} className="rounded-md border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: chartColors[index] }} />
                      <p className="text-sm font-semibold text-slate-700">{item.name}</p>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-950">{item.value}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Upcoming deadlines</h2>
                  <p className="text-sm text-slate-500">Nearest project and task due dates</p>
                </div>
                <CalendarDays size={22} className="text-ocean" />
              </div>

              {upcomingDeadlines.length ? (
                <div className="mt-5 space-y-3">
                  {upcomingDeadlines.map((item) => (
                    <div key={`${item.type}-${item.id}`} className="rounded-md border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-100 hover:shadow-md">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge tone={item.type === 'Task' ? 'blue' : 'slate'}>{item.type}</Badge>
                            <Badge tone={item.priority === 'High' ? 'red' : 'amber'}>{item.priority}</Badge>
                          </div>
                          <p className="mt-3 font-semibold text-slate-950">{item.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.context}</p>
                        </div>
                        <p className="text-sm font-semibold text-slate-700">{formatDate(item.date)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState className="mt-5" title="No upcoming deadlines" description="Add project or task deadlines to track what is due next." />
              )}
            </Card>
          </section>

          <section className="grid gap-6 xl:grid-cols-2">
            <Card>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Recent projects</h2>
                  <p className="text-sm text-slate-500">Latest academic workspaces</p>
                </div>
                <Button as={Link} to="/projects" size="sm" variant="secondary">
                  View All
                </Button>
              </div>

              {recentProjects.length ? (
                <div className="mt-5 space-y-3">
                  {recentProjects.map((project) => (
                    <Link key={project._id} to={`/projects/${project._id}`} className="block rounded-md border border-slate-200 bg-white p-4 transition hover:border-ocean hover:shadow-sm">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold text-slate-950">{project.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{project.category}</p>
                        </div>
                        <Badge tone={project.status === 'Completed' ? 'green' : project.status === 'In Progress' ? 'blue' : 'amber'}>
                          {project.status}
                        </Badge>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <EmptyState className="mt-5" title="No recent projects" description="Projects you create will appear here." />
              )}
            </Card>

            <Card>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Recent tasks</h2>
                  <p className="text-sm text-slate-500">Newest work items across projects</p>
                </div>
                <Button as={Link} to="/tasks" size="sm" variant="secondary">
                  View All
                </Button>
              </div>

              {recentTasks.length ? (
                <div className="mt-5 space-y-3">
                  {recentTasks.map((task) => (
                    <div key={task._id} className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold text-slate-950">{task.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{getProjectTitle(task)}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Badge tone={task.priority === 'High' ? 'red' : task.priority === 'Medium' ? 'blue' : 'green'}>
                            {task.priority}
                          </Badge>
                          <Badge tone={task.status === 'Completed' ? 'green' : task.status === 'In Progress' ? 'blue' : 'amber'}>
                            {task.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState className="mt-5" title="No recent tasks" description="Tasks you create will appear here." />
              )}
            </Card>
          </section>
        </div>
      ) : null}
    </DashboardLayout>
  );
}
