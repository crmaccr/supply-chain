import { useEffect, useState } from "react";
import { getParticulars, createParticular } from "../services/api.js";

function ParticularsPage({ token, onBack }) {
  const [particulars, setParticulars] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadParticulars();
  }, []);

  const loadParticulars = async () => {
    setError("");
    try {
      const data = await getParticulars(token);
      setParticulars(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    try {
      await createParticular(token, name.trim());
      setName("");
      await loadParticulars();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl bg-slate-50 p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Particulars</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Manage particulars used when creating transactions.
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
          onClick={onBack}
        >
          Back
        </button>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h3 className="text-lg font-semibold text-slate-900">
            Existing particulars
          </h3>
          <span className="text-sm text-slate-500">
            {particulars.length} items
          </span>
        </div>
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
        <ul className="mt-4 space-y-2">
          {particulars.length === 0 && (
            <li className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              No particulars yet.
            </li>
          )}
          {particulars.map((p) => (
            <li
              key={p.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
            >
              {p.name}
            </li>
          ))}
        </ul>

        <form
          onSubmit={submit}
          className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]"
        >
          <label className="space-y-2 text-sm font-semibold text-slate-700">
            Add particular
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter new particular"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Adding…" : "Add particular"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ParticularsPage;
