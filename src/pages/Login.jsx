import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(true);
  const [name, setName] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  //operator that determines whether to use localhost or the live environment
  const API_BASE =
    (window.location.hostname === "localhost"
      ? "http://localhost:3000/api"
      : "https://sdev-255-project.onrender.com/api");

    
// error handling for returned json. if blank ignore but if isn't json then it doesn't work

  async function readJsonResponse(response) {
    const text = await response.text();
    if (!text) return {};
    try {
      return JSON.parse(text);
    } catch {
      throw new Error("The API returned invalid JSON. Check that the server is running.");
    }
  }

  //trim removes the whitespace from the email
  //also error handling things

  async function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    if (isRegistering && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setError("");
    setLoading(true);

    //this is complicated but basically it changes the response between registering and login depending what the user is doing

    try {
      const response = await fetch(`${API_BASE}/auth/${isRegistering ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });
      const data = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to sign in.");
      }

      // puts signin things into local storage

      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("coursePortalToken", data.token);
      storage.setItem("coursePortalUser", JSON.stringify(data.user));
      window.location.assign("/SDEV-255-Project/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  //this is the bulk of the login page form and functionality
  // use states store most of the information
  // at the is just a nice loading message for the user's sake if it takes a while

  return (
    <main className="login-layout">
      <section className="login-panel" aria-labelledby="login-title">
        <p className="login-eyebrow">Course Portal</p>
        <h1 id="login-title" className="login-title">
          {isRegistering ? "Create account" : "Welcome back"}
        </h1>
        <p className="login-copy">
          {isRegistering ? "Register to manage courses and view the catalog." : "Sign in to manage courses and view the catalog."}
        </p>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                id="name"
                type="text"
                className="form-control form-control-lg"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            </div>
          )}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              id="email"
              type="email"
              className="form-control form-control-lg"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="form-control form-control-lg"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input
                id="remember"
                className="form-check-input"
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              <label className="form-check-label" htmlFor="remember">Remember me</label>
            </div>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setIsRegistering((registering) => !registering);
                setError("");
              }}
            >
              {isRegistering ? "Sign in instead" : "Create account"}
            </button>
          </div>
          <button type="submit" className="btn btn-turquoise btn-lg w-100" disabled={loading}>
            {loading
              ? (isRegistering ? "Creating account..." : "Signing in...")
              : (isRegistering ? "Create account" : "Sign in")}
          </button>
        </form>
      </section>
    </main>
  );
}

export default Login;
