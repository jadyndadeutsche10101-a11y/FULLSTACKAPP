import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Database,
  FolderKanban,
  GraduationCap,
  LockKeyhole,
  Menu,
  ServerCog,
  ShieldCheck,
  Sparkles,
  TimerReset,
  X
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';

const features = [
  { icon: FolderKanban, title: 'Project planning', copy: 'Organize academic work by project, deadline, status, and priority.' },
  { icon: CheckCircle2, title: 'Task momentum', copy: 'Break large coursework into manageable tasks and track completion.' },
  { icon: BarChart3, title: 'Progress insights', copy: 'Use dashboard metrics and charts to understand your workload.' }
];

const technologies = [
  { icon: Database, label: 'MongoDB', copy: 'Structured academic project data' },
  { icon: ServerCog, label: 'Express API', copy: 'REST endpoints for app workflows' },
  { icon: LockKeyhole, label: 'JWT Auth', copy: 'Protected student workspace' },
  { icon: Sparkles, label: 'React UI', copy: 'Responsive Vite dashboard' }
];

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <section className="relative bg-[linear-gradient(135deg,#07111f_0%,#123b5d_46%,#e46f61_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.20),transparent_24rem),radial-gradient(circle_at_80%_10%,rgba(46,157,103,0.26),transparent_22rem)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/20 to-transparent" />
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-white text-ocean shadow-xl">
              <GraduationCap size={21} />
            </span>
            StudySprint Pro
          </Link>

          <nav className="hidden items-center gap-6 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-50 backdrop-blur md:flex" aria-label="Landing navigation">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#technology" className="transition hover:text-white">Technology</a>
            <a href="#project" className="transition hover:text-white">Project</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button as={Link} to="/login" variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
              Login
            </Button>
            <Button as={Link} to="/register" className="bg-white text-slate-950 hover:bg-blue-50">
              Register
            </Button>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md bg-white/10 text-white md:hidden"
            onClick={() => setIsMenuOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </header>

        {isMenuOpen ? (
          <div className="relative z-10 mx-6 rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur-xl md:hidden">
            <div className="grid gap-3 text-sm font-semibold">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#technology" onClick={() => setIsMenuOpen(false)}>Technology</a>
              <a href="#project" onClick={() => setIsMenuOpen(false)}>Project</a>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button as={Link} to="/login" variant="secondary">Login</Button>
                <Button as={Link} to="/register">Register</Button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="relative mx-auto grid max-w-7xl content-center gap-10 px-6 pb-20 pt-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <div className="flex flex-col justify-center">
            <Badge tone="blue" className="w-fit bg-white/15 text-white ring-white/25">
              DLBCSPJWD01 Student Productivity Application
            </Badge>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-tight tracking-normal text-white md:text-6xl">
              Manage coursework with the focus of a premium study dashboard.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
              StudySprint Pro helps students plan academic projects, convert deadlines into tasks, keep project notes, and track completion before submission pressure builds.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={Link} to="/register" className="bg-white text-slate-950 hover:bg-blue-50" icon={ArrowRight} size="lg">
                Start Planning
              </Button>
              <Button as={Link} to="/login" variant="ghost" className="border border-white/25 text-white hover:bg-white/10 hover:text-white" size="lg">
                Login
              </Button>
            </div>
            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg border border-white/20 bg-white/10 p-3 shadow-xl shadow-slate-950/10 backdrop-blur">
                <ShieldCheck size={20} />
                <span className="text-sm font-semibold">JWT protected student workspace</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-white/20 bg-white/10 p-3 shadow-xl shadow-slate-950/10 backdrop-blur">
                <TimerReset size={20} />
                <span className="text-sm font-semibold">Deadline-first task planning</span>
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="grid content-center gap-4">
            <Card className="border-white/25 bg-white/15 text-white shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-blue-50">Academic sprint</p>
                  <h2 className="mt-1 text-2xl font-bold">MERN Portfolio Project</h2>
                </div>
                <Badge tone="green" className="bg-emerald-400/20 text-white ring-emerald-200/30">76%</Badge>
              </div>
              <div className="mt-6 h-3 rounded-full bg-white/15">
                <div className="h-3 w-3/4 rounded-full bg-white" />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {['Projects', 'Tasks', 'Notes'].map((item, index) => (
                  <div key={item} className="rounded-lg border border-white/15 bg-white/10 p-4">
                    <p className="text-2xl font-bold">{[4, 18, 9][index]}</p>
                    <p className="mt-1 text-xs font-semibold text-blue-50">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-lg border border-white/15 bg-slate-950/20 p-4">
                <div className="flex items-center justify-between text-sm font-semibold text-blue-50">
                  <span>Next deadline</span>
                  <span>15 Jul 2026</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/90">Submit MERN project package with README, seed data, tests, and screenshots.</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="features" className="bg-mist px-6 py-20 text-slate-950 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <Badge tone="blue">Student workflows</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-normal sm:text-4xl">Everything a coursework sprint needs.</h2>
            <p className="mt-4 leading-7 text-slate-600">The interface is designed around real academic routines: deadlines, deliverables, notes, and progress proof.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} interactive>
                <feature.icon className="mb-4 text-ocean" size={28} />
                <h3 className="text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="technology" className="bg-white px-6 py-20 text-slate-950 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <Badge tone="green">MERN stack</Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-normal sm:text-4xl">Built as a full-stack academic portfolio.</h2>
              <p className="mt-4 leading-7 text-slate-600">
                StudySprint Pro demonstrates browser-based React routing, authenticated REST APIs, MongoDB persistence, and responsive component design.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {technologies.map((tech) => (
                <Card key={tech.label} className="bg-slate-50">
                  <tech.icon className="text-coral" size={25} />
                  <h3 className="mt-4 font-bold">{tech.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{tech.copy}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="project" className="bg-slate-950 px-6 py-20 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <Badge tone="amber" className="bg-amber-400/15 text-amber-100 ring-amber-200/25">Project explanation</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-normal sm:text-4xl">A productivity app for students managing complex submissions.</h2>
          </div>
          <Card className="border-white/10 bg-white/10 text-white">
            <ClipboardList className="text-coral" size={30} />
            <p className="mt-4 leading-8 text-slate-100">
              The application models an academic workflow where each student owns projects, breaks them into tasks, tracks task status and priority, and uses dashboard statistics to understand what needs attention next.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} to="/register" className="bg-white text-slate-950 hover:bg-blue-50">Create Account</Button>
              <Button as={Link} to="/login" variant="ghost" className="border border-white/20 text-white hover:bg-white/10 hover:text-white">View Login</Button>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
