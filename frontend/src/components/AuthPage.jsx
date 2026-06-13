import { useState } from "react";
import { loginUser, registerUser } from "../services/api.js";

function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        await registerUser(username, password);
      }

      const data = await loginUser(username, password);
      onAuthenticated(data.access_token);
      setUsername("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-extrabold">
            {mode === "login" ? "Login" : "Register"}
          </h1>
          <div className="inline-flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              type="button"
              className={`px-4 py-2 ${mode === "login" ? "bg-gray-800 text-white" : "text-gray-600"}`}
              onClick={() => setMode("login")}
            >
              Sign in
            </button>
            <button
              type="button"
              className={`px-4 py-2 ${mode === "register" ? "bg-gray-800 text-white" : "text-gray-600"}`}
              onClick={() => setMode("register")}
            >
              Create
            </button>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-900 text-white py-2 rounded-lg font-semibold disabled:opacity-60"
            >
              {loading
                ? "Processing…"
                : mode === "login"
                  ? "Sign In"
                  : "Register"}
            </button>
          </div>
        </form>

        {error && <div className="mt-4 text-sm text-red-600">{error}</div>}
      </div>
    </div>
  );
}

export default AuthPage;
