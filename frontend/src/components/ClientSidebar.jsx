function ClientSidebar({ clients, selectedClientId, onSelect, loading }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Clients</h2>
        {loading && <div className="text-sm text-slate-500">Loading…</div>}
      </div>
      <ul className="space-y-2">
        {clients.map((client) => (
          <li
            key={client.id}
            className={`cursor-pointer rounded-2xl border px-4 py-3 text-slate-900 transition ${
              client.id === selectedClientId
                ? "border-indigo-500 bg-indigo-50 font-semibold"
                : "border-transparent bg-slate-50 hover:border-slate-300 hover:bg-slate-100"
            }`}
            onClick={() => onSelect(client.id)}
          >
            {client.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClientSidebar;
