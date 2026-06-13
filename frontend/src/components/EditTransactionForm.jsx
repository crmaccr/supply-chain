import { useEffect, useState } from "react";

function EditTransactionForm({ transaction, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    date: transaction.date || "",
    description: transaction.description || "",
    kind: transaction.kind || "sale",
    quantity: transaction.quantity ?? "",
    unit_price: transaction.unit_price ?? "",
    amount: transaction.amount ?? "",
    paid_amount: transaction.paid_amount ?? "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData({
      date: transaction.date || "",
      description: transaction.description || "",
      kind: transaction.kind || "sale",
      quantity: transaction.quantity ?? "",
      unit_price: transaction.unit_price ?? "",
      amount: transaction.amount ?? "",
      paid_amount: transaction.paid_amount ?? "",
    });
  }, [transaction]);

  const updateField = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.description.trim()) {
      setError("Transaction description is required");
      return;
    }

    setLoading(true);
    try {
      await onSave(transaction.id, {
        date: formData.date,
        description: formData.description.trim(),
        kind: formData.kind,
        quantity: Number(formData.quantity) || 0,
        unit_price: Number(formData.unit_price) || 0,
        amount: Number(formData.amount) || 0,
        paid_amount: Number(formData.paid_amount) || 0,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-semibold text-slate-900">
          Edit transaction
        </h3>
      </div>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Date
          <input
            value={formData.date}
            onChange={updateField("date")}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700 sm:col-span-2">
          Description
          <input
            value={formData.description}
            onChange={updateField("description")}
            required
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Kind
          <select
            value={formData.kind}
            onChange={updateField("kind")}
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="sale">Sale</option>
            <option value="buy">Buy</option>
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Quantity
          <input
            type="number"
            step="1"
            value={formData.quantity}
            onChange={updateField("quantity")}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Unit price
          <input
            type="number"
            step="0.01"
            value={formData.unit_price}
            onChange={updateField("unit_price")}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Amount
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={updateField("amount")}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Paid amount
          <input
            type="number"
            step="0.01"
            value={formData.paid_amount}
            onChange={updateField("paid_amount")}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Saving..." : "Save transaction"}
          </button>
          <button
            type="button"
            className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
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

export default EditTransactionForm;
