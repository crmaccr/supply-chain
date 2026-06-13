import { useEffect, useState } from "react";
import AuthPage from "./components/AuthPage.jsx";
import ClientSidebar from "./components/ClientSidebar.jsx";
import ClientDetails from "./components/ClientDetails.jsx";
import AddClientForm from "./components/AddClientForm.jsx";
import AddTransactionForm from "./components/AddTransactionForm.jsx";
import ParticularsPage from "./components/ParticularsPage.jsx";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
  fetchClients,
  fetchClientSummary,
  createClient,
  createTransaction,
  updateClient,
  deleteClient,
  updateTransaction,
  deleteTransaction,
} from "./services/api.js";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("suppliers_token") || "",
  );
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [clientSummary, setClientSummary] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("dashboard");

  useEffect(() => {
    if (token) {
      loadClients();
    }
  }, [token]);

  const loadClients = async () => {
    setError("");
    setLoading(true);

    try {
      const data = await fetchClients(token);
      setClients(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadClientSummary = async (clientId) => {
    setError("");
    setLoading(true);

    try {
      const data = await fetchClientSummary(token, clientId);
      setClientSummary(data);
      setSelectedClientId(clientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthenticated = (accessToken) => {
    localStorage.setItem("suppliers_token", accessToken);
    setToken(accessToken);
    setClientSummary(null);
    setSelectedClientId(null);
  };

  const handleCreateClient = async ({ name, description }) => {
    setError("");
    setLoading(true);

    try {
      const newClient = await createClient(token, { name, description });
      await loadClients();
      await loadClientSummary(newClient.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTransaction = async (transaction) => {
    if (!selectedClientId) {
      setError("Please select a client first.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await createTransaction(token, selectedClientId, transaction);
      await loadClientSummary(selectedClientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateClient = async (updated) => {
    if (!selectedClientId) {
      setError("Select a client before updating.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await updateClient(token, selectedClientId, updated);
      await loadClients();
      await loadClientSummary(selectedClientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClient = async (clientId) => {
    setError("");
    setLoading(true);

    try {
      await deleteClient(token, clientId);
      setClientSummary(null);
      setSelectedClientId(null);
      await loadClients();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTransaction = async (transactionId, updated) => {
    if (!selectedClientId) {
      setError("Select a client before updating a transaction.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await updateTransaction(token, selectedClientId, transactionId, updated);
      await loadClientSummary(selectedClientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTransaction = async (transactionId) => {
    if (!selectedClientId) {
      setError("Select a client before deleting a transaction.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await deleteTransaction(token, selectedClientId, transactionId);
      await loadClientSummary(selectedClientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("suppliers_token");
    setToken("");
    setClients([]);
    setSelectedClientId(null);
    setClientSummary(null);
    setError("");
  };

  if (!token) {
    return <AuthPage onAuthenticated={handleAuthenticated} />;
  }

  return (
    <Tooltip.Provider>
      <div className="mx-auto max-w-[1400px] px-6 py-6 sm:px-8">
        <div className="mb-6 rounded-3xl bg-slate-50 p-6 shadow-sm sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Supplier Dashboard
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              View buys, sales, and outstanding balances by client.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-0">
            <button
              className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
              onClick={() => setView("particulars")}
            >
              Particulars
            </button>
            <button
              className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              onClick={logout}
            >
              Log out
            </button>
          </div>
        </div>

        {view === "particulars" ? (
          <ParticularsPage token={token} onBack={() => setView("dashboard")} />
        ) : (
          <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
            <aside className="space-y-6 xl:sticky xl:top-6">
              <ClientSidebar
                clients={clients}
                selectedClientId={selectedClientId}
                onSelect={loadClientSummary}
                loading={loading}
              />
              <AddClientForm onCreate={handleCreateClient} />
            </aside>

            <main className="space-y-6">
              {error && (
                <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              )}
              <ClientDetails
                clientSummary={clientSummary}
                onUpdateClient={handleUpdateClient}
                onDeleteClient={handleDeleteClient}
                onUpdateTransaction={handleUpdateTransaction}
                onDeleteTransaction={handleDeleteTransaction}
              />
              {selectedClientId && (
                <AddTransactionForm
                  onCreate={handleCreateTransaction}
                  token={token}
                />
              )}
            </main>
          </div>
        )}
      </div>
    </Tooltip.Provider>
  );
}

export default App;
