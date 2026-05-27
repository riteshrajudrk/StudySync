import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { Input } from "../../components/common/Input";

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    avatar: user?.avatar || ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await updateProfile(form);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.65fr_1.35fr]">
      <Card className="text-center">
        <img src={form.avatar || user?.avatar} alt={user?.name} className="mx-auto h-28 w-28 rounded-[30px]" />
        <h2 className="mt-4 text-2xl font-semibold text-apptext">{user?.name}</h2>
        <p className="mt-2 text-sm text-appsecondary">{user?.email}</p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-appmutedsurface p-4 dark:!bg-slate-900">
            <p className="text-xl font-semibold text-apptext">{user?.studyHours?.toFixed(1) || "0.0"}</p>
            <p className="text-sm text-appsecondary">Study hours</p>
          </div>
          <div className="rounded-2xl bg-appmutedsurface p-4 dark:!bg-slate-900">
            <p className="text-xl font-semibold text-apptext">{user?.streak || 0}</p>
            <p className="text-sm text-appsecondary">Day streak</p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-2xl font-semibold text-apptext">Profile settings</h3>
        <p className="mt-2 text-sm text-appsecondary">Update your study identity, room presence, and avatar.</p>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Input
            label="Name"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
          <Input
            label="Avatar URL"
            value={form.avatar}
            onChange={(event) => setForm((current) => ({ ...current, avatar: event.target.value }))}
          />
          <label className="grid gap-2 text-sm text-appsecondary">
            <span>Bio</span>
            <textarea
              className="min-h-36 w-full rounded-2xl border border-appborder bg-appsurface px-4 py-3 text-apptext outline-none focus:border-blue-600 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:focus:border-indigo-400"
              value={form.bio}
              onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))}
            />
          </label>
          <Button type="submit" disabled={submitting} className="w-full sm:w-fit">
            {submitting ? "Saving..." : "Save changes"}
          </Button>
        </form>
      </Card>
    </div>
  );
};
