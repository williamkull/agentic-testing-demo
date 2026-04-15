import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Agentic Testing Demo</h1>
        <p className="mt-1 text-slate-600">
          A minimal, self-contained application under test. Everything the scenarios reference is
          here locally — no external dependencies.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/forms/practice-form"
          data-testid="home-link-practice-form"
          className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-400"
        >
          <h2 className="text-lg font-semibold">Practice Form</h2>
          <p className="mt-1 text-sm text-slate-600">
            Fill and submit a multi-field form with validation.
          </p>
        </Link>
        <Link
          to="/elements/web-tables"
          data-testid="home-link-web-tables"
          className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-400"
        >
          <h2 className="text-lg font-semibold">Web Tables</h2>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, search and delete rows in a CRUD table.
          </p>
        </Link>
      </div>
    </section>
  );
}
