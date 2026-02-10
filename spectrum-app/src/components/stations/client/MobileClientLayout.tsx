import { useState, useEffect, useRef } from "react";
import { useSpectrumStore } from "../../../stores/useSpectrumStore";
import { WORD_BANK, SCRIPTS, QUICK_ACTIONS } from "../../../data/constants";
import type { InputMode } from "../../../types";
import { formatTime } from "../../../utils/time";

const AGENT_NUMBER = Math.floor(Math.random() * 900 + 100);

/** Client-facing station with constrained input methods (word bank, scripts, quick actions, free text). */
export function MobileClientLayout() {
    const { messages, addMessage, isConnected } = useSpectrumStore();
    const [inputMode, setInputMode] = useState<InputMode>("wordbank");
    const [activeCategory, setActiveCategory] = useState(Object.keys(WORD_BANK)[0]);
    const [activeScriptCat, setActiveScriptCat] = useState("Favourites");
    const [composedText, setComposedText] = useState("");
    const [textInput, setTextInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const onSend = (text: string, method: "script" | "composed" | "typed" | "quick") => {
        addMessage({
            text,
            sender: 'client',
            time: formatTime(),
            method
        });
    };

    const handleSendComposed = () => {
        if (composedText.trim()) {
            onSend(composedText.trim(), "composed");
            setComposedText("");
        }
    };

    const handleSendText = () => {
        if (textInput.trim()) {
            onSend(textInput.trim(), "typed");
            setTextInput("");
        }
    };

    const handleWordTap = (word: string) => {
        setComposedText(prev => prev ? prev + " " + word : word);
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--bg)", fontFamily: "'Inter', sans-serif" }}>
            {/* Header */}
            <div style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)", color: "var(--black)", padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--gray)", flexShrink: 0, zIndex: 10 }}>
                <div>
                    <div style={{ fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: 600 }}>Service Officer</div>
                    <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em" }}>Agent #{AGENT_NUMBER}</div>
                </div>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: isConnected ? "var(--green)" : "var(--orange)", boxShadow: "0 0 0 2px white" }} />
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
                {messages.length === 0 && (
                    <div style={{ textAlign: "center", color: "var(--gray-dark)", fontSize: 13, padding: "40px 20px", lineHeight: 1.6 }}>
                        <div style={{ fontSize: 28, marginBottom: 12 }}>💬</div>
                        Use the keyboard below to compose your message
                    </div>
                )}
                {messages.map((msg, i) => (
                    <div key={i} style={{ alignSelf: msg.sender === "client" ? "flex-end" : "flex-start", maxWidth: "78%" }}>
                        <div style={{ padding: "10px 14px", borderRadius: msg.sender === "client" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: msg.sender === "client" ? "var(--yellow)" : "white", color: msg.sender === "client" ? "var(--black)" : "var(--text)", fontSize: 14, lineHeight: 1.5, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: msg.sender === "client" ? "none" : "1px solid var(--gray)" }}>
                            {msg.text}
                        </div>
                        <div style={{ fontSize: 10, color: "var(--gray-dark)", marginTop: 3, textAlign: msg.sender === "client" ? "right" : "left", paddingLeft: 4, paddingRight: 4 }}>
                            {msg.time}
                            {msg.sender === "client" && msg.method && (
                                <span style={{ marginLeft: 6, opacity: 0.7 }}>via {msg.method}</span>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Compose bar */}
            {composedText && (
                <div style={{ padding: "8px 16px", background: "rgba(245,197,66,0.1)", display: "flex", alignItems: "center", gap: 8, borderTop: "1px solid rgba(245,197,66,0.2)" }}>
                    <div style={{ flex: 1, fontSize: 13, color: "var(--black)" }}>{composedText}</div>
                    <button onClick={() => setComposedText("")} style={{ background: "none", border: "none", color: "var(--gray-dark)", cursor: "pointer", fontSize: 16 }}>✕</button>
                    <button onClick={handleSendComposed} style={{ background: "var(--yellow)", color: "var(--black)", border: "none", borderRadius: 24, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Send</button>
                </div>
            )}

            {/* Input Mode Selector */}
            <div style={{ display: "flex", borderTop: "1px solid var(--gray)", background: "white" }}>
                <div style={{ padding: "8px 12px", cursor: "pointer", fontSize: 18, borderRight: "1px solid var(--gray)", background: inputMode === "quick" ? "rgba(245,197,66,0.1)" : "transparent" }} onClick={() => setInputMode(inputMode === "quick" ? "wordbank" : "quick")}>
                    ✋
                </div>
                <div style={{ flex: 1, display: "flex" }}>
                    {inputMode === "text" ? (
                        <div style={{ display: "flex", flex: 1, padding: "6px 10px", gap: 6, alignItems: "center" }}>
                            <input value={textInput} onChange={e => setTextInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSendText()} placeholder="Type a message..." style={{ flex: 1, border: "1px solid var(--gray)", borderRadius: 24, padding: "8px 14px", fontSize: 13, outline: "none", color: "var(--text)", background: "white" }} />
                            <button onClick={handleSendText} style={{ background: "var(--yellow)", color: "var(--black)", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>➤</button>
                        </div>
                    ) : (
                        <div style={{ display: "flex", flex: 1 }}>
                            <button onClick={() => setInputMode("wordbank")} style={{ flex: 1, padding: "10px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: inputMode === "wordbank" ? 700 : 400, color: inputMode === "wordbank" ? "var(--black)" : "var(--text-dim)", background: inputMode === "wordbank" ? "rgba(245,197,66,0.1)" : "transparent", borderBottom: inputMode === "wordbank" ? "2px solid var(--yellow)" : "none" }}>Word Bank</button>
                            <button onClick={() => setInputMode("scripts")} style={{ flex: 1, padding: "10px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: inputMode === "scripts" ? 700 : 400, color: inputMode === "scripts" ? "var(--black)" : "var(--text-dim)", background: inputMode === "scripts" ? "rgba(245,197,66,0.1)" : "transparent", borderBottom: inputMode === "scripts" ? "2px solid var(--yellow)" : "none" }}>Scripts</button>
                        </div>
                    )}
                </div>
                <div style={{ padding: "8px 12px", cursor: "pointer", fontSize: 18, borderLeft: "1px solid var(--gray)", background: inputMode === "text" ? "rgba(245,197,66,0.1)" : "transparent" }} onClick={() => setInputMode(inputMode === "text" ? "wordbank" : "text")}>
                    ⌨️
                </div>
            </div>

            {/* Keyboard Area */}
            <div style={{ height: 220, background: "white", overflowY: "auto", borderTop: "1px solid var(--gray)" }}>
                {inputMode === "quick" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 12 }}>
                        {QUICK_ACTIONS.map((a, i) => (
                            <button key={i} onClick={() => onSend(a.text, "quick")}
                                style={{ padding: "14px 10px", background: "white", border: "1px solid var(--gray)", borderRadius: 12, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transition: "all 0.2s" }}
                                onMouseOver={e => { e.currentTarget.style.background = "rgba(245,197,66,0.1)"; e.currentTarget.style.borderColor = "#f5c542"; }}
                                onMouseOut={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e5e5e5"; }}
                            >
                                <span style={{ fontSize: 22 }}>{a.icon}</span>
                                <span style={{ fontSize: 12, color: "var(--text)" }}>{a.text}</span>
                            </button>
                        ))}
                    </div>
                )}

                {inputMode === "wordbank" && (
                    <div style={{ display: "flex", height: "100%" }}>
                        <div style={{ width: 100, borderRight: "1px solid var(--gray)", overflowY: "auto", paddingTop: 6 }}>
                            {Object.keys(WORD_BANK).map(cat => (
                                <div key={cat} onClick={() => setActiveCategory(cat)}
                                    style={{ padding: "10px 12px", fontSize: 12, cursor: "pointer", color: activeCategory === cat ? "var(--black)" : "var(--text-dim)", fontWeight: activeCategory === cat ? 700 : 400, background: activeCategory === cat ? "rgba(245,197,66,0.1)" : "transparent", borderLeft: activeCategory === cat ? "3px solid var(--yellow)" : "3px solid transparent" }}>{cat}</div>
                            ))}
                        </div>
                        <div style={{ flex: 1, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                            {(WORD_BANK[activeCategory] || []).map((word, i) => (
                                <button key={i} onClick={() => handleWordTap(word)}
                                    style={{ padding: "10px 14px", background: "white", border: "1px solid var(--gray)", borderRadius: 12, cursor: "pointer", textAlign: "left", fontSize: 13, transition: "all 0.2s", color: "var(--text)" }}
                                    onMouseOver={e => { e.currentTarget.style.background = "rgba(245,197,66,0.1)"; e.currentTarget.style.borderColor = "#f5c542"; }}
                                    onMouseOut={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e5e5e5"; }}
                                >{word}</button>
                            ))}
                        </div>
                    </div>
                )}

                {inputMode === "scripts" && (
                    <div style={{ display: "flex", height: "100%" }}>
                        <div style={{ width: 100, borderRight: "1px solid var(--gray)", overflowY: "auto", paddingTop: 6 }}>
                            {Object.keys(SCRIPTS).map(cat => (
                                <div key={cat} onClick={() => setActiveScriptCat(cat)}
                                    style={{ padding: "10px 12px", fontSize: 12, cursor: "pointer", color: activeScriptCat === cat ? "var(--black)" : "var(--text-dim)", fontWeight: activeScriptCat === cat ? 700 : 400, background: activeScriptCat === cat ? "rgba(245,197,66,0.1)" : "transparent", borderLeft: activeScriptCat === cat ? "3px solid var(--yellow)" : "3px solid transparent" }}>{cat}</div>
                            ))}
                        </div>
                        <div style={{ flex: 1, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                            {(SCRIPTS[activeScriptCat] || []).map((s, i) => (
                                <button key={i} onClick={() => onSend(s.text, "script")}
                                    style={{ padding: "10px 14px", background: "white", border: "1px solid var(--gray)", borderRadius: 12, cursor: "pointer", textAlign: "left", fontSize: 13, display: "flex", alignItems: "center", gap: 10, transition: "all 0.2s", color: "var(--text)" }}
                                    onMouseOver={e => { e.currentTarget.style.background = "rgba(245,197,66,0.1)"; e.currentTarget.style.borderColor = "#f5c542"; }}
                                    onMouseOut={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e5e5e5"; }}
                                >
                                    <span style={{ fontSize: 20 }}>{s.icon}</span>
                                    <span>{s.text}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {inputMode === "text" && (
                    <div style={{ padding: 20, textAlign: "center", color: "var(--text-dim)", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
                        Use the text field above to type freely
                    </div>
                )}
            </div>
        </div>
    );
}
