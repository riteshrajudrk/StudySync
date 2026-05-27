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
    <Card className="flex h-[70vh] min-h-[500px] flex-col overflow-hidden sm:h-[560px]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-apptext">Room chat</h3>
          <p className="text-sm text-appsecondary">Persistent discussion for goals, blockers, and accountability.</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1 sm:pr-2">
        {messages.map((message) => (
          <div key={message._id} className="flex gap-3 rounded-2xl bg-appmutedsurface p-3">
            <img src={message.sender?.avatar} alt={message.sender?.name} className="h-9 w-9 shrink-0 rounded-2xl bg-slate-200 dark:bg-white/10 sm:h-10 sm:w-10" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-apptext">{message.sender?.name}</p>
                <span className="text-xs text-appmuted">{formatDateTime(message.timestamp)}</span>
              </div>
              <p className="mt-2 break-words text-sm leading-6 text-appsecondary">{message.message}</p>
            </div>
          </div>
        ))}
        {typingUsers.length > 0 && (
          <p className="text-sm text-appsecondary">{typingUsers.join(", ")} typing...</p>
        )}
        <div ref={endRef} />
      </div>

      <form className="sticky bottom-0 mt-4 flex flex-col gap-3 border-t border-appborder bg-appcard pt-4 backdrop-blur dark:bg-brand-950/90 sm:flex-row" onSubmit={handleSubmit}>
        <input
          className="w-full rounded-2xl border border-appborder bg-appsurface px-4 py-3 text-apptext placeholder:text-appmuted sm:flex-1"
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
