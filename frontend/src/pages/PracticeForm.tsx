import { useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react';
import Modal from '../components/Modal';
import DependentStateCity from '../components/DependentStateCity';

type Gender = 'male' | 'female' | 'other';
type Hobby = 'sports' | 'reading' | 'music';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  gender: Gender | '';
  mobile: string;
  dob: string;
  age: string;
  subjects: string[];
  hobbies: Hobby[];
  filename: string;
  address: string;
  state: string;
  city: string;
}

const EMPTY: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  gender: '',
  mobile: '',
  dob: '',
  age: '',
  subjects: [],
  hobbies: [],
  filename: '',
  address: '',
  state: '',
  city: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOB_RE = /^\d{4}-\d{2}-\d{2}$/;
const MOBILE_RE = /^\d{10}$/;

export default function PracticeForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [subjectDraft, setSubjectDraft] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const toggleHobby = (h: Hobby) => {
    setForm((f) => ({
      ...f,
      hobbies: f.hobbies.includes(h) ? f.hobbies.filter((x) => x !== h) : [...f.hobbies, h],
    }));
  };

  const addSubject = () => {
    const v = subjectDraft.trim();
    if (v && !form.subjects.includes(v)) {
      setForm((f) => ({ ...f, subjects: [...f.subjects, v] }));
    }
    setSubjectDraft('');
  };

  const onSubjectKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSubject();
    }
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setField('filename', file?.name ?? '');
  };

  const validate = (f: FormState): Partial<Record<keyof FormState, string>> => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!f.firstName.trim()) errs.firstName = 'First Name is required';
    if (!f.lastName.trim()) errs.lastName = 'Last Name is required';
    if (f.email && !EMAIL_RE.test(f.email)) errs.email = 'Email must be a valid email address';
    if (!f.gender) errs.gender = 'Gender is required';
    if (f.dob && !DOB_RE.test(f.dob)) errs.dob = 'DOB must be YYYY-MM-DD';
    const ageNum = Number(f.age);
    if (!f.age || !Number.isFinite(ageNum) || ageNum < 18) {
      errs.age = 'Must be 18 or older';
    }
    return errs;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(form);
    }
  };

  const fieldLabel = 'block text-sm font-medium text-slate-700';
  const inputClass =
    'mt-1 block w-full rounded-md border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:ring-slate-500 bg-white';

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Practice Form</h1>
        <p className="mt-1 text-slate-600">Fill out every field and submit.</p>
      </header>

      <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={fieldLabel}>
            First Name
            <input
              data-testid="pf-first-name"
              type="text"
              value={form.firstName}
              onChange={(e) => setField('firstName', e.target.value)}
              className={inputClass}
            />
            {errors.firstName && (
              <span data-testid="pf-error-first-name" className="text-xs text-red-600">
                {errors.firstName}
              </span>
            )}
          </label>
          <label className={fieldLabel}>
            Last Name
            <input
              data-testid="pf-last-name"
              type="text"
              value={form.lastName}
              onChange={(e) => setField('lastName', e.target.value)}
              className={inputClass}
            />
            {errors.lastName && (
              <span data-testid="pf-error-last-name" className="text-xs text-red-600">
                {errors.lastName}
              </span>
            )}
          </label>
        </div>

        <label className={fieldLabel}>
          Email
          <input
            data-testid="pf-email"
            type="email"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && (
            <span data-testid="pf-error-email" className="text-xs text-red-600">
              {errors.email}
            </span>
          )}
        </label>

        <fieldset>
          <legend className={fieldLabel}>Gender</legend>
          <div className="mt-2 flex gap-4">
            {(['male', 'female', 'other'] as const).map((g) => (
              <label key={g} className="inline-flex items-center gap-2 text-sm">
                <input
                  data-testid={`pf-gender-${g}`}
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={() => setField('gender', g)}
                />
                <span className="capitalize">{g}</span>
              </label>
            ))}
          </div>
          {errors.gender && (
            <span data-testid="pf-error-gender" className="text-xs text-red-600">
              {errors.gender}
            </span>
          )}
        </fieldset>

        <label className={fieldLabel}>
          Mobile Number
          <input
            data-testid="pf-mobile"
            type="tel"
            value={form.mobile}
            onChange={(e) => setField('mobile', e.target.value)}
            className={inputClass}
          />
          {errors.mobile && (
            <span data-testid="pf-error-mobile" className="text-xs text-red-600">
              {errors.mobile}
            </span>
          )}
        </label>

        <label className={fieldLabel}>
          Date of Birth (YYYY-MM-DD)
          <input
            data-testid="pf-dob"
            type="text"
            placeholder="1990-01-01"
            value={form.dob}
            onChange={(e) => setField('dob', e.target.value)}
            className={inputClass}
          />
          {errors.dob && (
            <span data-testid="pf-error-dob" className="text-xs text-red-600">
              {errors.dob}
            </span>
          )}
        </label>

        <label className={fieldLabel}>
          Age
          <input
            data-testid="pf-age"
            type="number"
            min={0}
            value={form.age}
            onChange={(e) => setField('age', e.target.value)}
            className={inputClass}
          />
          {errors.age && (
            <span data-testid="pf-error-age" className="text-xs text-red-600">
              {errors.age}
            </span>
          )}
        </label>

        <label className={fieldLabel}>
          Subjects (press Enter or comma to add)
          <input
            data-testid="pf-subjects"
            type="text"
            value={subjectDraft}
            onChange={(e) => setSubjectDraft(e.target.value)}
            onKeyDown={onSubjectKey}
            onBlur={addSubject}
            className={inputClass}
          />
          {form.subjects.length > 0 && (
            <ul data-testid="pf-subjects-list" className="mt-2 flex flex-wrap gap-2">
              {form.subjects.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-800"
                  data-testid={`pf-subject-${s}`}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </label>

        <fieldset>
          <legend className={fieldLabel}>Hobbies</legend>
          <div className="mt-2 flex gap-4">
            {(['sports', 'reading', 'music'] as const).map((h) => (
              <label key={h} className="inline-flex items-center gap-2 text-sm">
                <input
                  data-testid={`pf-hobby-${h}`}
                  type="checkbox"
                  checked={form.hobbies.includes(h)}
                  onChange={() => toggleHobby(h)}
                />
                <span className="capitalize">{h}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={fieldLabel}>
          Picture (optional)
          <input
            data-testid="pf-picture"
            type="file"
            onChange={onFile}
            className="mt-1 block w-full text-sm"
          />
          {form.filename && (
            <span data-testid="pf-picture-name" className="text-xs text-slate-600">
              {form.filename}
            </span>
          )}
        </label>

        <label className={fieldLabel}>
          Current Address
          <textarea
            data-testid="pf-address"
            value={form.address}
            onChange={(e) => setField('address', e.target.value)}
            rows={3}
            className={inputClass}
          />
        </label>

        <DependentStateCity
          state={form.state}
          city={form.city}
          onStateChange={(s) => setField('state', s)}
          onCityChange={(c) => setField('city', c)}
        />

        <div className="pt-2">
          <button
            data-testid="pf-submit"
            type="submit"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Submit
          </button>
        </div>
      </form>

      <Modal
        open={submitted !== null}
        title="Thanks for submitting the form"
        testId="pf-modal"
        closeTestId="pf-modal-close"
        onClose={() => setSubmitted(null)}
      >
        {submitted && (
          <table className="w-full text-sm">
            <tbody>
              {(
                [
                  ['Name', `${submitted.firstName} ${submitted.lastName}`],
                  ['Email', submitted.email],
                  ['Gender', submitted.gender],
                  ['Mobile', submitted.mobile],
                  ['Date of Birth', submitted.dob],
                  ['Age', submitted.age],
                  ['Subjects', submitted.subjects.join(', ')],
                  ['Hobbies', submitted.hobbies.join(', ')],
                  ['Picture', submitted.filename],
                  ['Address', submitted.address],
                  ['State and City', `${submitted.state} ${submitted.city}`.trim()],
                ] as const
              ).map(([label, value]) => (
                <tr key={label} data-testid={`pf-modal-row-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <th className="py-1 pr-3 text-left font-medium text-slate-600">{label}</th>
                  <td className="py-1 text-slate-900">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Modal>
    </section>
  );
}
