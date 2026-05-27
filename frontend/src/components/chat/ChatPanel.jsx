import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { formatDateTime } from "../../utils/format";
import { Button } from "../common/Button";
import { Card } from "../common/Card";

export const ChatPanel = ({ messages, typingUsers, onSend, onTyping }) => {
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }
    onSend(draft);
    setDraft("");
    onTyping(false);
  };

  return (
    <Card className="flex h-[70vh] min-h-[500px] flex-col overflow-hidden dark:!bg-slate-950 sm:h-[560px]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Room chat</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">Persistent discussion for goals, blockers, and accountability.</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1 sm:pr-2">
        {messages.map((message) => (
          <div key={message._id} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:!border-slate-800 dark:!bg-slate-900">
            <img src={message.sender?.avatar} alt={message.sender?.name} className="h-9 w-9 shrink-0 rounded-2xl bg-slate-200 dark:bg-slate-800/90 sm:h-10 sm:w-10" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-slate-900 dark:text-white">{message.sender?.name}</p>
                <span className="text-xs text-slate-400 dark:text-slate-500">{formatDateTime(message.timestamp)}</span>
              </div>
              <p className="mt-2 break-words text-sm leading-6 text-slate-600 dark:text-slate-300">{message.message}</p>
            </div>
          </div>
        ))}
        {typingUsers.length > 0 && (
          <p className="text-sm text-slate-600 dark:text-slate-400">{typingUsers.join(", ")} typing...</p>
        )}
        <div ref={endRef} />
      </div>

      <form className="sticky bottom-0 mt-4 flex flex-col gap-3 border-t border-slate-200 bg-white/90 pt-4 backdrop-blur-md dark:!border-slate-800 dark:!bg-slate-950 sm:flex-row" onSubmit={handleSubmit}>
        <input
          className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400 sm:flex-1"
          placeholder="Share progress or ask a quick question..."
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            onTyping(Boolean(event.target.value.trim()));
          }}
        />
        <Button type="submit" className="w-full gap-2 sm:w-auto">
          <SendHorizontal className="h-4 w-4" />
          Send
        </Button>
      </form>
    </Card>
  );
};
