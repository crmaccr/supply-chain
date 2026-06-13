import { useState } from "react";
import TransactionsTable from "./TransactionsTable.jsx";
import ClientEditForm from "./ClientEditForm.jsx";
import EditTransactionForm from "./EditTransactionForm.jsx";

function ClientDetails({
  clientSummary,
  onUpdateClient,
  onDeleteClient,
  onUpdateTransaction,
  onDeleteTransaction,
}) {
  const [isEditingClient, setIsEditingClient] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  if (!clientSummary) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm text-slate-700">
        <h2 className="text-2xl font-semibold text-slate-900">
          Select a client
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Choose a client from the left to view their purchases, sales, and
          payment status.
        </p>
      </div>
    );
  }

  const handleDeleteClient = () => {
    if (window.confirm("Delete this client and all transactions?")) {
      onDeleteClient(clientSummary.client.id);
    }
  };

  const handleUpdateClient = async (updated) => {
    await onUpdateClient(updated);
    setIsEditingClient(false);
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
  };

  const handleCancelTransaction = () => {
    setEditingTransaction(null);
  };

  const handleSaveTransaction = async (transactionId, updated) => {
    await onUpdateTransaction(transactionId, updated);
    setEditingTransaction(null);
  };

  return (
    <>
      <div className="bg-white rounded-3xl shadow-sm p-6 mb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h2 className="text-2xl font-semibold text-slate-900">
                {clientSummary.client.name}
              </h2>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800"
                  onClick={() => setIsEditingClient(true)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-2xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-rose-600"
                  onClick={handleDeleteClient}
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {clientSummary.client.description || "No client description"}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
              <span className="block text-xs uppercase tracking-[0.24em] text-slate-400">
                Total amount
              </span>
              <strong className="mt-2 block text-xl text-slate-900">
                ${clientSummary.total_amount.toFixed(2)}
              </strong>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
              <span className="block text-xs uppercase tracking-[0.24em] text-slate-400">
                Total paid
              </span>
              <strong className="mt-2 block text-xl text-slate-900">
                ${clientSummary.total_paid.toFixed(2)}
              </strong>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
              <span className="block text-xs uppercase tracking-[0.24em] text-slate-400">
                Total due
              </span>
              <strong className="mt-2 block text-xl text-slate-900">
                ${clientSummary.total_due.toFixed(2)}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {isEditingClient && (
        <ClientEditForm
          client={clientSummary.client}
          onSave={handleUpdateClient}
          onCancel={() => setIsEditingClient(false)}
        />
      )}

      {editingTransaction ? (
        <EditTransactionForm
          transaction={editingTransaction}
          onSave={handleSaveTransaction}
          onCancel={handleCancelTransaction}
        />
      ) : (
        <TransactionsTable
          transactions={clientSummary.transactions}
          clientName={clientSummary.client.name}
          onEdit={handleEditTransaction}
          onDelete={onDeleteTransaction}
        />
      )}
    </>
  );
}

export default ClientDetails;
