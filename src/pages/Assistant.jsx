import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Bot,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { useToast } from "../context/ToastContext";
import { aiApi } from "../services/api";

const SUGGESTED_PROMPTS = [
  "What could cause a headache?",
  "Explain common cold symptoms.",
  "How can I improve my sleep?",
  "What are the common symptoms of dehydration?",
  "What should I ask my doctor about my symptoms?",
];

function Assistant() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [liveAiConfigured, setLiveAiConfigured] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);
  const { showToast } = useToast();

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await aiApi.getHistory();
        setMessages(res.messages || []);
        setLiveAiConfigured(Boolean(res.liveAiConfigured));
      } catch (err) {
        setError(err.message || "Unable to load conversation history.");
      } finally {
        setLoadingHistory(false);
      }
    };
    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendMessageText = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setError("");
    setSending(true);
    setInput("");

    try {
      const res = await aiApi.sendMessage(trimmed);
      setLiveAiConfigured(Boolean(res.liveAiConfigured));
      setMessages((prev) => [...prev, res.userMessage, res.assistantMessage]);
    } catch (err) {
      setError(err.message || "Could not send message. Please try again.");
      setInput(trimmed);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessageText(input);
  };

  const handleClear = async () => {
    try {
      await aiApi.clearHistory();
      setMessages([]);
      showToast("Conversation history cleared.", "info");
    } catch (err) {
      showToast(err.message || "Unable to clear conversation.", "error");
    }
  };

  const latestUrgency = messages.some(
    (m) => m.role === "assistant" && m.metadata?.urgencyDetected
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <h1>AI Health Assistant</h1>
            <span className={`badge ${liveAiConfigured ? "badge-success" : "badge-warning"}`}>
              <Sparkles size={12} />
              {liveAiConfigured
                ? "Live AI Connected"
                : "Demo Educational Mode (No AI API Key Set)"}
            </span>
          </div>
          <p>
            Ask general health questions in plain language and review suggested questions
            to bring to your clinician.
          </p>
        </div>

        {messages.length > 0 && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleClear}>
            <Trash2 size={15} />
            Clear Conversation
          </button>
        )}
      </div>

      {/* Safety Disclaimer */}
      <div className="alert alert-info" style={{ marginBottom: 16 }}>
        <ShieldAlert size={19} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Educational Assistant Only:</strong> CareAccess AI is not a doctor,
          cannot diagnose conditions, and never prescribes medications or dosages.{" "}
          {!liveAiConfigured && (
            <span>
              Currently running in <strong>Demo Educational Mode</strong>—configure{" "}
              <code>GEMINI_API_KEY</code> or <code>OPENAI_API_KEY</code> on the backend
              for live AI responses.
            </span>
          )}
        </div>
      </div>

      {latestUrgency && (
        <div className="alert alert-danger" style={{ marginBottom: 16 }}>
          <AlertTriangle size={19} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Urgent Symptoms Mentioned:</strong> If you or someone nearby has
            severe chest pain, trouble breathing, sudden weakness, or is in crisis, call
            local emergency services or visit the nearest emergency department immediately.{" "}
            <Link to="/dashboard/emergency" style={{ fontWeight: 700, textDecoration: "underline" }}>
              Emergency Info
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-danger" style={{ marginBottom: 16 }}>
          <span>{error}</span>
        </div>
      )}

      <div className="chat-shell">
        <div className="chat-messages">
          {loadingHistory ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div className="skeleton skeleton-line" style={{ width: "60%", height: 48 }} />
              <div className="skeleton skeleton-line" style={{ width: "75%", height: 72 }} />
            </div>
          ) : messages.length === 0 ? (
            <div style={{ margin: "auto", textAlign: "center", maxWidth: 560, padding: 16 }}>
              <div className="icon-box" style={{ margin: "0 auto 14px" }}>
                <Bot size={22} />
              </div>
              <h2 style={{ fontSize: 19, marginBottom: 8 }}>
                Ask a General Health Question
              </h2>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 18 }}>
                Choose a suggested topic below or type your own question to start a
                conversation.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="chip-btn"
                    onClick={() => sendMessageText(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg._id}
                  className={`chat-bubble-row ${isUser ? "user" : "assistant"}`}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isUser ? "var(--color-primary)" : "var(--color-primary-soft)",
                      color: isUser ? "#fff" : "var(--color-primary-dark)",
                    }}
                  >
                    {isUser ? <User size={16} /> : <Bot size={16} />}
                  </div>

                  <div>
                    <div className={`chat-bubble ${isUser ? "user" : "assistant"}`}>
                      {msg.content}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--color-text-muted)",
                        marginTop: 4,
                        textAlign: isUser ? "right" : "left",
                      }}
                    >
                      {!isUser && msg.metadata?.mode === "demo" && "Demo Mode · "}
                      {!isUser && msg.metadata?.mode === "live-ai" && `${msg.metadata.provider} · `}
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {sending && (
            <div className="chat-bubble-row assistant">
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--color-primary-soft)",
                  color: "var(--color-primary-dark)",
                }}
              >
                <Bot size={16} />
              </div>
              <div className="chat-bubble assistant">Preparing educational response...</div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {messages.length > 0 && (
          <div
            style={{
              padding: "8px 16px",
              borderTop: "1px solid var(--color-border)",
              background: "var(--color-bg)",
              display: "flex",
              gap: 8,
              overflowX: "auto",
            }}
          >
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="chip-btn"
                style={{ whiteSpace: "nowrap", fontSize: 12 }}
                onClick={() => sendMessageText(prompt)}
                disabled={sending}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <form className="chat-input-area" onSubmit={handleSubmit}>
          <textarea
            className="textarea"
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessageText(input);
              }
            }}
            placeholder="Ask a general health question (e.g., How can I improve my sleep?)..."
            aria-label="Message AI Health Assistant"
            style={{ resize: "none" }}
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={sending || !input.trim()}
            style={{ height: 46 }}
          >
            <Send size={16} />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Assistant;
