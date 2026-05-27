import { useState } from "react";
import toast from "react-hot-toast";
import { roomApi } from "../../api/roomApi";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { Input } from "../common/Input";

export const CreateRoomModal = ({ onCreated, onClose }) => {
  const [form, setForm] = useState({
    roomName: "",
    description: "",
    maxParticipants: 8,
    tags: "",
    focusModeEnabled: true
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        maxParticipants: Number(form.maxParticipants),
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      };
      const { data } = await roomApi.create(payload);
      toast.success("Room created");
      onCreated(data.room);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-appoverlay/40 p-4 backdrop-blur-md dark:bg-brand-950/80 sm:p-6">
      <div className="grid min-h-full place-items-center">
        <Card className="w-full max-w-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold text-apptext sm:text-xl">Create study room</h3>
            <Button type="button" variant="ghost" onClick={onClose} className="w-full sm:w-auto">
              Close
            </Button>
          </div>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <Input
              label="Room name"
              placeholder="Frontend Interview Sprint"
              value={form.roomName}
              onChange={(event) => setForm((current) => ({ ...current, roomName: event.target.value }))}
              required
            />
            <label className="grid gap-2 text-sm text-appsecondary">
              <span>Description</span>
              <textarea
                className="min-h-28 w-full rounded-2xl border border-appborder bg-appsurface px-4 py-3 text-apptext outline-none focus:border-blue-600 dark:focus:border-brand-400"
                placeholder="Set goals, agenda, and room expectations."
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Max participants"
                type="number"
                min="2"
                max="100"
                value={form.maxParticipants}
                onChange={(event) => setForm((current) => ({ ...current, maxParticipants: event.target.value }))}
              />
              <Input
                label="Tags"
                placeholder="DSA, React, Mock interview"
                value={form.tags}
                onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
              />
            </div>
            <label className="flex items-center gap-3 rounded-2xl border border-appborder bg-appsurface px-4 py-3 text-sm text-appsecondary">
              <input
                type="checkbox"
                checked={form.focusModeEnabled}
                onChange={(event) => setForm((current) => ({ ...current, focusModeEnabled: event.target.checked }))}
              />
              Enable focus mode by default
            </label>
            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? "Creating..." : "Create Room"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
