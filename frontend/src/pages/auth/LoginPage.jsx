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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(form);
      navigate("/dashboard");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto max-w-md">
      <h2 className="text-2xl font-semibold text-apptext sm:text-3xl">Welcome back</h2>
      <p className="mt-2 text-sm text-appsecondary">Log in to rejoin your study rooms and continue your streak.</p>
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
      </form>
      <p className="mt-6 text-sm text-appsecondary">
        New to StudySync?{" "}
        <Link to="/register" className="text-indigo-600 dark:text-mint">
          Create an account
        </Link>
      </p>
    </Card>
  );
};
