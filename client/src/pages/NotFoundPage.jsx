import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-6 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">404</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">The page you requested is not part of this academic workspace.</p>
        <Button as={Link} className="mt-6" to="/">
          Return home
        </Button>
      </div>
    </main>
  );
}
