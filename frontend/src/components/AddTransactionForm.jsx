import { useState, useEffect } from "react";
import { getParticulars } from "../services/api.js";
import * as Select from "@radix-ui/react-select";
import DatePicker from "./DatePicker.jsx";
import * as Tooltip from "@radix-ui/react-tooltip";

const initialState = {
  description: "",
  kind: "sale",
  quantity: "",
  unit_price: "",
  amount: "",
  paid_amount: "",
};

function AddTransactionForm({ onCreate, token }) {
  const today = new Date().toISOString().slice(0, 10);
  const [transaction, setTransaction] = useState({
    ...initialState,
    date: today,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [particulars, setParticulars] = useState([]);

  const updateField = (field) => (event) => {
    setTransaction((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await getParticulars(token);
        if (mounted) setParticulars(data);
      } catch (e) {
        // ignore
      }
    }
    if (token) load();
    return () => (mounted = false);
  }, [token]);

  // auto-calculate amount = quantity * unit_price
  useEffect(() => {
    const q = Number(transaction.quantity) || 0;
    const p = Number(transaction.unit_price) || 0;
    const amt = q * p;
    setTransaction((prev) => ({
      ...prev,
      amount: amt ? amt.toFixed(2) : "",
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transaction.quantity, transaction.unit_price]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (!transaction.description.trim()) {
      setError("Transaction particular is required");
      return;
    }

    setLoading(true);
    try {
      await onCreate({
        date: transaction.date || undefined,
        description: transaction.description.trim(),
        kind: "sale",
        quantity: Number(transaction.quantity) || 0,
        unit_price: Number(transaction.unit_price) || 0,
        amount: Number(transaction.amount) || 0,
        paid_amount: Number(transaction.paid_amount) || 0,
      });
      setTransaction({
        ...initialState,
        date: new Date().toISOString().slice(0, 10),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">
      <h3 className="text-xl font-semibold text-slate-900 mb-5">
        Add transaction
      </h3>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Date
          <DatePicker
            value={transaction.date}
            onChange={(iso) => setTransaction((t) => ({ ...t, date: iso }))}
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Particulars
          <div>
            <Select.Root
              value={transaction.description}
              onValueChange={(val) =>
                setTransaction((t) => ({ ...t, description: val }))
              }
            >
              <Select.Trigger className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-left text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <Select.Value placeholder="-- select --" />
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="rounded-2xl border border-slate-200 bg-white shadow-xl mt-2">
                  <Select.Viewport>
                    {particulars.map((p) => (
                      <Select.Item
                        key={p.id}
                        value={p.name}
                        className="px-4 py-3 cursor-pointer text-slate-900 hover:bg-slate-100"
                      >
                        <Select.ItemText>{p.name}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Quantity
          <input
            type="number"
            step="1"
            value={transaction.quantity}
            onChange={updateField("quantity")}
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Unit price
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <input
                type="number"
                step="0.01"
                value={transaction.unit_price}
                onChange={updateField("unit_price")}
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="top"
                className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow-lg"
              >
                Price per unit (e.g. 12.50)
                <Tooltip.Arrow className="fill-slate-900" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Amount
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <input
                type="number"
                step="0.01"
                value={transaction.amount}
                readOnly
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm"
              />
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="top"
                className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow-lg"
              >
                Total amount (quantity × unit price)
                <Tooltip.Arrow className="fill-slate-900" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Paid amount
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <input
                type="number"
                step="0.01"
                value={transaction.paid_amount}
                onChange={updateField("paid_amount")}
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="top"
                className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow-lg"
              >
                Amount paid by the client
                <Tooltip.Arrow className="fill-slate-900" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="sm:col-span-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Saving..." : "Add transaction"}
        </button>
      </form>
      {error && (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}
    </div>
  );
}

export default AddTransactionForm;
