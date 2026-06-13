function TransactionsTable({ transactions, clientName, onEdit, onDelete }) {
  const handleDownloadPdf = () => {
    const formattedRows = transactions
      .map((tx, index) => {
        const unitPrice = tx.unit_price ? `$${tx.unit_price.toFixed(2)}` : "-";
        const amount = `$${tx.amount.toFixed(2)}`;
        const paid = `$${tx.paid_amount.toFixed(2)}`;

        return `
          <tr>
            <td>${index + 1}</td>
            <td>${tx.date || "-"}</td>
            <td>${tx.description}</td>
            <td>${tx.kind}</td>
            <td class="text-center">${tx.quantity ?? "-"}</td>
            <td class="text-right">${unitPrice}</td>
            <td class="text-right">${amount}</td>
            <td class="text-right">${paid}</td>
          </tr>`;
      })
      .join("");

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Transactions for ${clientName || "Client"}</title>
          <style>
            body { font-family: Inter, system-ui, sans-serif; color: #0f172a; padding: 24px; }
            h1 { margin-bottom: 0.5rem; font-size: 1.6rem; }
            p { margin: 0 0 1.5rem; color: #475569; }
            table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
            th, td { padding: 12px 14px; border: 1px solid #e2e8f0; }
            th { background: #f8fafc; text-align: left; color: #334155; }
            td.text-right { text-align: right; }
            td.text-center { text-align: center; }
          </style>
        </head>
        <body>
          <h1>Transactions for ${clientName || "Client"}</h1>
          <p>Export date: ${new Date().toLocaleString()}</p>
          <table>
            <thead>
              <tr>
                <th>SN.</th>
                <th>Date</th>
                <th>Description</th>
                <th>Kind</th>
                <th>Qty</th>
                <th>Unit price</th>
                <th>Amount</th>
                <th>Paid</th>
              </tr>
            </thead>
            <tbody>
              ${formattedRows}
            </tbody>
          </table>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  if (!transactions.length) {
    return (
      <div className="rounded-3xl bg-white shadow-sm p-6 text-slate-600">
        No transactions available.
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white shadow-sm p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Transactions</h3>
          <span className="text-sm text-slate-500">
            {transactions.length} rows
          </span>
        </div>
        {clientName && (
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            Download as PDF
          </button>
        )}
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200">
        <div className="grid grid-cols-[56px_120px_1.5fr_80px_60px_120px_120px_120px_170px] gap-0 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
          <div>SN.</div>
          <div>Date</div>
          <div>Description</div>
          <div>Kind</div>
          <div>Qty</div>
          <div>Unit price</div>
          <div>Amount</div>
          <div>Paid</div>
          <div>Actions</div>
        </div>
        <div className="divide-y divide-slate-200 bg-white">
          {transactions.map((tx, index) => (
            <div
              key={tx.id}
              className="grid grid-cols-[56px_120px_1.5fr_80px_60px_120px_120px_120px_170px] gap-0 px-4 py-4 text-sm text-slate-800 items-center"
            >
              <div className="text-slate-600 text-center">{index + 1}</div>
              <div className="text-slate-600">{tx.date || "-"}</div>
              <div>{tx.description}</div>
              <div className="capitalize text-slate-600">{tx.kind}</div>
              <div className="text-center text-slate-600">
                {tx.quantity ?? "-"}
              </div>
              <div className="text-right text-slate-600">
                {tx.unit_price ? `$${tx.unit_price.toFixed(2)}` : "-"}
              </div>
              <div className="text-right font-semibold">
                ${tx.amount.toFixed(2)}
              </div>
              <div className="text-right text-slate-600">
                ${tx.paid_amount.toFixed(2)}
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
                  onClick={() => onEdit(tx)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-rose-600"
                  onClick={() => onDelete(tx.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TransactionsTable;
