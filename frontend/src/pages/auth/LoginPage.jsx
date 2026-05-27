import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { Input } from "../../components/common/Input";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    try {
      await login(form);
      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(error.message || "Unable to log in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto max-w-md">
      <div className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-indigo-600 dark:border dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-sky-200">
        Welcome back
      </div>
      <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">Continue your focused rhythm</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Log in to rejoin your study rooms and continue your streak.</p>
      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          required
        />
        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          required
        />
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Logging in..." : "Login"}
        </Button>
        {errorMessage ? <p className="text-sm text-rose-500 dark:text-rose-300">{errorMessage}</p> : null}
      </form>
      <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
        New to StudySync?{" "}
        <Link to="/register" className="text-indigo-600 dark:text-sky-300">
          Create an account
        </Link>
      </p>
    </Card>
  );
};
