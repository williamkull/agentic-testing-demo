import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';

interface Row {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  salary: number;
  department: string;
}

const SEED: Row[] = [
  { id: 1, firstName: 'Cierra', lastName: 'Vega', email: 'cierra@example.com', age: 39, salary: 10000, department: 'Insurance' },
  { id: 2, firstName: 'Alden', lastName: 'Cantrell', email: 'alden@example.com', age: 45, salary: 12000, department: 'Compliance' },
  { id: 3, firstName: 'Kierra', lastName: 'Gentry', email: 'kierra@example.com', age: 29, salary: 2000, department: 'Legal' },
];

type FormState = Omit<Row, 'id'>;
const EMPTY: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  age: 0,
  salary: 0,
  department: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WebTables() {
  const [rows, setRows] = useState<Row[]>(SEED);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.firstName, r.lastName, r.email, String(r.age), String(r.salary), r.department]
        .some((v) => v.toLowerCase().includes(q)),
    );
  }, [rows, search]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY);
    setErrors([]);
    setFormOpen(true);
  };

  const openEdit = (row: Row) => {
    setEditingId(row.id);
    setForm({
      firstName: row.firstName,
      lastName: row.lastName,
      email: row.email,
      age: row.age,
      salary: row.salary,
      department: row.department,
    });
    setErrors([]);
    setFormOpen(true);
  };

  const onField = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
    const val =
      key === 'age' || key === 'salary' ? Number(e.target.value || 0) : e.target.value;
    setForm((f) => ({ ...f, [key]: val }));
  };

  const validate = (f: FormState): string[] => {
    const e: string[] = [];
    if (!f.firstName.trim()) e.push('First Name is required');
    if (!f.lastName.trim()) e.push('Last Name is required');
    if (!EMAIL_RE.test(f.email)) e.push('Email must be a valid email');
    if (!Number.isFinite(f.age) || f.age <= 0) e.push('Age must be > 0');
    if (!Number.isFinite(f.salary) || f.salary < 0) e.push('Salary must be >= 0');
    if (!f.department.trim()) e.push('Department is required');
    return e;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (errs.length > 0) return;

    if (editingId !== null) {
      setRows((rs) => rs.map((r) => (r.id === editingId ? { ...r, ...form } : r)));
    } else {
      setRows((rs) => {
        const nextId = (rs.reduce((m, r) => Math.max(m, r.id), 0) || 0) + 1;
        return [...rs, { id: nextId, ...form }];
      });
    }
    setFormOpen(false);
  };

  const onDelete = (id: number) => {
    setRows((rs) => rs.filter((r) => r.id !== id));
  };

  const inputClass =
    'mt-1 block w-full rounded-md border-slate-300 px-3 py-2 text-sm shadow-sm bg-white';
  const fieldLabel = 'block text-sm font-medium text-slate-700';

  return (
    <section className="space-y-6">
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Web Tables</h1>
          <p className="mt-1 text-slate-600">Create, edit, search and delete rows.</p>
        </div>
        <button
          data-testid="wt-add"
          type="button"
          onClick={openAdd}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Add
        </button>
      </header>

      <div>
        <input
          data-testid="wt-search"
          type="search"
          placeholder="Type to search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border-slate-300 px-3 py-2 text-sm shadow-sm bg-white"
        />
      </div>

      <div className="overflow-hidden rounded-lg bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-left text-slate-700">
            <tr>
              <th className="px-3 py-2">First Name</th>
              <th className="px-3 py-2">Last Name</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Age</th>
              <th className="px-3 py-2">Salary</th>
              <th className="px-3 py-2">Department</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody data-testid="wt-table">
            {filtered.length === 0 && (
              <tr data-testid="wt-empty">
                <td colSpan={7} className="px-3 py-6 text-center text-slate-500">
                  No rows
                </td>
              </tr>
            )}
            {filtered.map((r) => (
              <tr key={r.id} data-testid={`wt-row-${r.id}`} className="border-t border-slate-100">
                <td className="px-3 py-2">{r.firstName}</td>
                <td className="px-3 py-2">{r.lastName}</td>
                <td className="px-3 py-2">{r.email}</td>
                <td className="px-3 py-2">{r.age}</td>
                <td className="px-3 py-2">{r.salary}</td>
                <td className="px-3 py-2">{r.department}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-2">
                    <button
                      data-testid={`wt-edit-${r.id}`}
                      type="button"
                      onClick={() => openEdit(r)}
                      className="rounded-md bg-slate-200 px-2 py-1 text-xs font-medium hover:bg-slate-300"
                    >
                      Edit
                    </button>
                    <button
                      data-testid={`wt-delete-${r.id}`}
                      type="button"
                      onClick={() => onDelete(r.id)}
                      className="rounded-md bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <form
            data-testid="wt-form"
            onSubmit={onSubmit}
            className="w-full max-w-lg space-y-4 rounded-lg bg-white p-6 shadow-xl"
            noValidate
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {editingId !== null ? 'Edit row' : 'Registration Form'}
              </h2>
              <button
                data-testid="wt-form-close"
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={fieldLabel}>
                First Name
                <input
                  data-testid="wt-form-firstName"
                  type="text"
                  value={form.firstName}
                  onChange={onField('firstName')}
                  className={inputClass}
                />
              </label>
              <label className={fieldLabel}>
                Last Name
                <input
                  data-testid="wt-form-lastName"
                  type="text"
                  value={form.lastName}
                  onChange={onField('lastName')}
                  className={inputClass}
                />
              </label>
              <label className={`${fieldLabel} sm:col-span-2`}>
                Email
                <input
                  data-testid="wt-form-email"
                  type="email"
                  value={form.email}
                  onChange={onField('email')}
                  className={inputClass}
                />
              </label>
              <label className={fieldLabel}>
                Age
                <input
                  data-testid="wt-form-age"
                  type="number"
                  value={form.age}
                  onChange={onField('age')}
                  className={inputClass}
                />
              </label>
              <label className={fieldLabel}>
                Salary
                <input
                  data-testid="wt-form-salary"
                  type="number"
                  value={form.salary}
                  onChange={onField('salary')}
                  className={inputClass}
                />
              </label>
              <label className={`${fieldLabel} sm:col-span-2`}>
                Department
                <input
                  data-testid="wt-form-department"
                  type="text"
                  value={form.department}
                  onChange={onField('department')}
                  className={inputClass}
                />
              </label>
            </div>

            {errors.length > 0 && (
              <ul data-testid="wt-form-errors" className="list-disc space-y-1 pl-5 text-xs text-red-600">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}

            <button
              data-testid="wt-form-submit"
              type="submit"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Submit
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
