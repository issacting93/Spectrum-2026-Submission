import { useRef, useEffect } from "react";
import { useSpectrumStore } from "../../../stores/useSpectrumStore";
import { formatTime } from "../../../utils/time";
import styles from "./ClientStation.module.css";

interface CenterPanelProps {
    composedText: string;
    setComposedText: (text: string) => void;
}

export function CenterPanel({ composedText, setComposedText }: CenterPanelProps) {
    const messages = useSpectrumStore(state => state.messages);
    const addMessage = useSpectrumStore(state => state.addMessage);
    const isConnected = useSpectrumStore(state => state.isConnected);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (composedText.trim()) {
            addMessage({
                text: composedText.trim(),
                sender: 'client',
                time: formatTime(),
                method: 'composed'
            });
            setComposedText("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            handleSend();
        }
    };

    return (
        <div className={styles.centerPanel}>
            {/* Header */}
            <div className={styles.chatHeader}>
                <div className={styles.connectionStatus}>
                    <div className={styles.statusDot} style={{ background: isConnected ? "var(--green)" : "var(--orange)" }} />
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--black)" }}>Connected to Agent #530</div>
                </div>
                <button style={{ fontSize: 13, color: "var(--text-dim)", background: "transparent", border: "none", cursor: "pointer", fontWeight: 500 }}>
                    Exit to Menu
                </button>
            </div>

            {/* Messages */}
            <div className={styles.messagesContainer}>
                {messages.length === 0 && (
                    <div className={styles.emptyState}>
                        <div style={{ fontSize: 32 }}>💡</div>
                        <div style={{ fontSize: 14 }}>Suggested actions:</div>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
                            <span className={styles.suggestionTag}>Ask about household size</span>
                            <span className={styles.suggestionTag}>Check eligibility</span>
                        </div>
                    </div>
                )}

                {messages.map((msg, i) => (
                    <div key={i} className={styles.messageWrapper} style={{ alignItems: msg.sender === "client" ? "flex-end" : "flex-start" }}>
                        <div className={styles.messageMeta}>
                            {msg.sender === "client" ? "You" : "Agent"} · {msg.time}
                        </div>
                        <div className={styles.messageBubble} style={{
                            borderRadius: msg.sender === "client" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                            background: msg.sender === "client" ? "var(--blue)" : "var(--bg-subtle)",
                            color: msg.sender === "client" ? "white" : "var(--black)"
                        }}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <div className={styles.composerContainer}>
                <div className={styles.composerBox}>
                    <textarea
                        value={composedText}
                        onChange={(e) => setComposedText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        className={styles.textarea}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ fontSize: 11, color: "var(--text-dim)" }}>
                            Enter = new line · Cmd/Ctrl + Enter = Send
                        </div>
                        <button onClick={handleSend} disabled={!composedText.trim()}
                            className={styles.sendButton}
                            style={{
                                background: composedText.trim() ? "var(--blue)" : "var(--gray)",
                                color: "white",
                                cursor: composedText.trim() ? "pointer" : "not-allowed",
                                opacity: composedText.trim() ? 1 : 0.7
                            }}>
                            Send Message
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
