"use client";

/**
 * On-rails AI Copilot Panel (Phase 3-C).
 * Streams from /api/copilot/chat; every figure the model cites comes from the
 * engine computation ledger (ADR-0003). servedBy badge exposes failovers.
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

interface Msg {
  role: "user" | "assistant";
  content: string;
  servedBy?: string | null;
}

interface CopilotPanelProps {
  projectId?: string;
  industryId?: string;
}

const SUGGESTIONS_KEYS = ["copilot_q_gap", "copilot_q_bep", "copilot_q_waterfall"];

export default function CopilotPanel({ projectId, industryId }: CopilotPanelProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [servedBy, setServedBy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || busy) return;
      const history: Msg[] = [
        ...messages,
        { role: "user", content: q },
      ];
      setMessages([...history, { role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);
      setError(null);

      try {
        const res = await fetch("/api/copilot/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            messages: history.map((m) => ({ role: m.role, content: m.content })),
            ...(projectId ? { projectId } : {}),
            ...(industryId ? { industryId } : {}),
          }),
        });

        if (!res.ok || !res.body) {
          throw new Error(res.status === 503 ? t("copilot_unavailable") : t("copilot_error"));
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buf = "";
        let acc = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });

          let idx: number;
          while ((idx = buf.indexOf("\n")) !== -1) {
            const line = buf.slice(0, idx).trim();
            buf = buf.slice(idx + 1);
            if (!line.startsWith("data:")) continue;
            const payloadRaw = line.slice(5).trim();
            if (!payloadRaw) continue;

            // Event lines arrive as "event: x" already consumed by name below.
            try {
              const payload = JSON.parse(payloadRaw);
              if (payload.servedBy !== undefined) setServedBy(payload.servedBy);
              if (typeof payload.t === "string") {
                acc += payload.t;
                setMessages((prev) => {
                  const next = [...prev];
                  next[next.length - 1] = { role: "assistant", content: acc, servedBy };
                  return next;
                });
              }
              if (payload.message && !payload.t) {
                throw new Error(String(payload.message));
              }
            } catch (parseErr) {
              if ((parseErr as Error).message === t("copilot_error")) throw parseErr;
              /* non-JSON data line — ignore */
            }
          }
        }
      } catch (err) {
        setError((err as Error).message || t("copilot_error"));
      } finally {
        setBusy(false);
      }
    },
    [busy, messages, projectId, industryId, servedBy, t],
  );

  return (
    <div className="copilot-root">
      <style>{css}</style>

      {!open && (
        <button
          type="button"
          className="copilot-bubble"
          onClick={() => setOpen(true)}
          aria-label={t("copilot_open")}
          title={t("copilot_open")}
        >
          <MessageCircle size={22} />
        </button>
      )}

      {open && (
        <div className="copilot-panel" role="dialog" aria-label={t("copilot_title")}>
          <div className="copilot-head">
            <span className="copilot-dot" aria-hidden />
            <strong>{t("copilot_title")}</strong>
            {servedBy && (
              <span className="copilot-badge" title={t("copilot_served_by")}>
                {t("copilot_served_by").replace("{provider}", servedBy)}
              </span>
            )}
            <button type="button" className="copilot-close" onClick={() => setOpen(false)} aria-label="close">
              <X size={16} />
            </button>
          </div>

          <div className="copilot-list" ref={listRef}>
            {messages.length === 0 && (
              <div className="copilot-empty">
                <p>{t("copilot_empty_hint")}</p>
                {SUGGESTIONS_KEYS.map((k) => (
                  <button key={k} type="button" className="copilot-chip" onClick={() => send(t(k))}>
                    {t(k)}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`copilot-msg ${m.role}`}>
                <span>{m.content || (busy && i === messages.length - 1 ? t("copilot_thinking") : "")}</span>
                {m.role === "assistant" && i === messages.length - 1 && servedBy && (
                  <em className="copilot-served">{t("copilot_served_by").replace("{provider}", servedBy)}</em>
                )}
              </div>
            ))}
            {error && <div className="copilot-err">{error}</div>}
          </div>

          <form
            className="copilot-form"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("copilot_placeholder")}
              maxLength={4000}
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label={t("copilot_send")}>
              <Send size={16} />
            </button>
          </form>
          <div className="copilot-foot">{t("copilot_disclaimer")}</div>
        </div>
      )}
    </div>
  );
}

/** Onyx-toned scoped styles (vanilla CSS per design-system rule). */
const css = `
.copilot-root{position:fixed;bottom:24px;right:24px;z-index:60;font-family:inherit}
.copilot-bubble{width:52px;height:52px;border-radius:50%;border:1px solid rgba(120,160,255,.35);background:rgba(16,20,34,.85);color:#8ab4ff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.45)}
.copilot-bubble:hover{transform:translateY(-2px)}
.copilot-panel{width:min(380px,92vw);height:min(520px,70vh);display:flex;flex-direction:column;border-radius:14px;background:rgba(13,17,30,.92);border:1px solid rgba(120,160,255,.25);box-shadow:0 12px 40px rgba(0,0,0,.55);backdrop-filter:blur(10px);overflow:hidden}
.copilot-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid rgba(120,160,255,.18);color:#dce6ff}
.copilot-dot{width:8px;height:8px;border-radius:50%;background:#37d67a}
.copilot-head strong{font-weight:600}
.copilot-badge{margin-left:auto;font-size:11px;color:#9fd0ff;border:1px solid rgba(120,160,255,.35);border-radius:999px;padding:2px 8px}
.copilot-close{color:#93a4c7;background:none;border:none;cursor:pointer;display:flex}
.copilot-list{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.copilot-empty p{color:#93a4c7;font-size:12px;margin:4px 0 8px}
.copilot-chip{display:block;width:fit-content;margin:4px 0;padding:6px 10px;font-size:12px;color:#bcd0ff;background:rgba(60,90,180,.18);border:1px solid rgba(120,160,255,.28);border-radius:999px;cursor:pointer;text-align:left}
.copilot-msg{max-width:88%;padding:8px 10px;border-radius:10px;font-size:13px;line-height:1.45;white-space:pre-wrap}
.copilot-msg.user{align-self:flex-end;background:rgba(70,110,220,.35);color:#eaf0ff}
.copilot-msg.assistant{align-self:flex-start;background:rgba(38,46,72,.75);color:#dbe4f5}
.copilot-served{display:block;margin-top:4px;font-size:10px;color:#8fa8d8;font-style:normal}
.copilot-err{align-self:center;font-size:12px;color:#ff9b9b;background:rgba(255,80,80,.12);padding:6px 10px;border-radius:8px}
.copilot-form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(120,160,255,.18)}
.copilot-form input{flex:1;background:rgba(8,10,18,.8);border:1px solid rgba(120,160,255,.25);border-radius:8px;padding:8px 10px;color:#e8eeff;font-size:13px}
.copilot-form button{background:rgba(70,110,220,.45);border:none;border-radius:8px;color:#fff;padding:0 12px;cursor:pointer}
.copilot-form button:disabled{opacity:.4;cursor:not-allowed}
.copilot-foot{padding:6px 12px;font-size:10px;color:#7787a8;border-top:1px solid rgba(120,160,255,.12)}
`;
