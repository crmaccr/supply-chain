import { useEffect, useState } from "react";

function ClientEditForm({ client, onSave, onCancel }) {
  const [name, setName] = useState(client.name);
  const [description, setDescription] = useState(client.description || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(client.name);
    setDescription(client.description || "");
  }, [client]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Client name is required");
      return;
    }

    setLoading(true);
    try {
      await onSave({ name: name.trim(), description: description.trim() });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 mt-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Edit client</h3>
      <form onSubmit={submit} className="grid gap-4">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Description
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <div className="flex flex-wrap gap-3 mt-1">
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Saving..." : "Save client"}
          </button>
          <button
            type="button"
            className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
      {error && (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}
    </div>
  );
}

export default ClientEditForm;
