import { useState, useEffect, useRef } from "react";
import { useSpectrumStore } from "../../stores/useSpectrumStore";
import { AI_CLARIFICATIONS, OFFICER_RESOURCES } from "../../data/constants";
import type { SidebarTab } from "../../types";
import { formatTime } from "../../utils/time";
import { useIsMobile } from "../../hooks/useIsMobile";

/** Officer-facing station with free-text input, AI-powered sidebar (clarifications, resources, client details). */
export function OfficerStation() {
    const { messages, addMessage, isConnected, clientInfo } = useSpectrumStore();
    const [textInput, setTextInput] = useState("");
    const [sidebarTab, setSidebarTab] = useState<SidebarTab>("clarify");
    const [showSimplified, setShowSimplified] = useState<Record<number, boolean>>({});
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const isMobile = useIsMobile();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const lastClientMsg = [...messages].reverse().find(m => m.sender === "client");
    const clarifications = lastClientMsg
        ? AI_CLARIFICATIONS[lastClientMsg.text.toLowerCase()] || AI_CLARIFICATIONS["default"]
        : AI_CLARIFICATIONS["default"];

    const handleSend = () => {
        if (textInput.trim()) {
            addMessage({
                text: textInput.trim(),
                sender: 'officer',
                time: formatTime()
            });
            setTextInput("");
        }
    };

    const handleClarificationClick = (text: string) => {
        setTextInput(text);
        if (isMobile) setSidebarOpen(false);
    };

    const sidebarContent = (
        <>
            {/* Sidebar tabs */}
            <div style={{ display: "flex", borderBottom: "1px solid var(--gray)" }}>
                {([
                    { key: "clarify", icon: "❓", label: "AI Assist" },
                    { key: "resources", icon: "📋", label: "Resources" },
                    { key: "details", icon: "👤", label: "Client" },
                ] as const).map(tab => (
                    <button key={tab.key} onClick={() => setSidebarTab(tab.key)}
                        style={{ flex: 1, padding: "10px 4px", border: "none", cursor: "pointer", background: sidebarTab === tab.key ? "rgba(66,90,245,0.06)" : "transparent", borderBottom: sidebarTab === tab.key ? "2px solid var(--blue)" : "2px solid transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 10, color: sidebarTab === tab.key ? "var(--blue)" : "var(--gray-dark)", fontWeight: sidebarTab === tab.key ? 600 : 400 }}>
                        <span style={{ fontSize: 16 }}>{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Sidebar content */}
            <div style={{ flex: 1, overflowY: "auto", padding: 12 }}>
                {sidebarTab === "clarify" && (
                    <div>
                        <div style={{ fontSize: 11, color: "var(--gray-dark)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Suggested Clarifications</div>
                        <div style={{ fontSize: 11, color: "var(--text-dim)", marginBottom: 12, padding: "8px 10px", background: "var(--bg-subtle)", borderRadius: 8, borderLeft: "3px solid var(--blue)" }}>AI-generated questions based on client's last message</div>
                        {clarifications.map((q, i) => (
                            <button key={i} onClick={() => handleClarificationClick(q)}
                                style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 12px", marginBottom: 8, background: "var(--bg-subtle)", border: "1px solid var(--gray)", borderRadius: 8, cursor: "pointer", fontSize: 12, lineHeight: 1.5, color: "var(--text)", transition: "all 0.2s" }}
                                onMouseOver={e => { e.currentTarget.style.background = "rgba(66,90,245,0.06)"; e.currentTarget.style.borderColor = "#425af5"; }}
                                onMouseOut={e => { e.currentTarget.style.background = "#f8f8f8"; e.currentTarget.style.borderColor = "#e5e5e5"; }}
                            >
                                <span style={{ color: "var(--blue)", marginRight: 4 }}>→</span> {q}
                            </button>
                        ))}
                    </div>
                )}

                {sidebarTab === "resources" && (
                    <div>
                        <div style={{ fontSize: 11, color: "var(--gray-dark)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Service Resources</div>
                        {OFFICER_RESOURCES.map((r, i) => (
                            <div key={i} style={{ marginBottom: 14, padding: 12, background: "var(--bg-subtle)", borderRadius: 8, border: "1px solid var(--gray)" }}>
                                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, color: "var(--black)" }}>{r.title}</div>
                                <div style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text-dim)" }}>
                                    {showSimplified[i] ? r.simplified : r.original}
                                </div>
                                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                                    <button onClick={() => setShowSimplified(prev => ({ ...prev, [i]: !prev[i] }))} style={{ background: "rgba(66,90,245,0.08)", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 10, color: "var(--blue)", cursor: "pointer", fontWeight: 600 }}>
                                        {showSimplified[i] ? "← Original" : "⚡ Simplify"}
                                    </button>
                                    <button onClick={() => { setTextInput(showSimplified[i] ? r.simplified : r.original); if (isMobile) setSidebarOpen(false); }} style={{ background: "var(--bg-subtle)", border: "1px solid var(--gray)", borderRadius: 6, padding: "4px 10px", fontSize: 10, color: "var(--text-dim)", cursor: "pointer" }}>
                                        📋 Copy to chat
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {sidebarTab === "details" && (
                    <div>
                        <div style={{ fontSize: 11, color: "var(--gray-dark)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Client Information</div>
                        <div style={{ padding: 14, background: "var(--bg-subtle)", borderRadius: 8, border: "1px solid var(--gray)" }}>
                            {Object.entries(clientInfo).map(([key, val]) => (
                                <div key={key} style={{ marginBottom: 10 }}>
                                    <div style={{ fontSize: 10, color: "var(--gray-dark)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{key}</div>
                                    <div style={{ fontSize: 13, color: "var(--black)", fontWeight: 500 }}>{val}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );

    return (
        <div style={{ display: "flex", height: "100%", fontFamily: "'Inter', sans-serif", background: "var(--bg-subtle)", position: "relative" }}>
            {/* Main chat area */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
                {/* Header */}
                <div style={{ background: "var(--black)", color: "white", padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
                    <div>
                        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: "0.05em", textTransform: "uppercase" }}>Client</div>
                        <div style={{ fontSize: 15, fontWeight: 600 }}>{clientInfo.name}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ padding: "3px 10px", background: "rgba(255,255,255,0.2)", borderRadius: 12, fontSize: 11 }}>Session Active</div>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: isConnected ? "var(--green)" : "var(--orange)" }} />
                        {isMobile && (
                            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8, padding: "4px 10px", fontSize: 11, color: "white", cursor: "pointer", fontWeight: 500 }}>
                                {sidebarOpen ? "✕" : "Tools"}
                            </button>
                        )}
                    </div>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, overflowY: "auto", padding: isMobile ? "12px" : "16px", display: "flex", flexDirection: "column", gap: 10 }}>
                    {messages.map((msg, i) => (
                        <div key={i} style={{ alignSelf: msg.sender === "officer" ? "flex-end" : "flex-start", maxWidth: isMobile ? "85%" : "75%" }}>
                            <div style={{ padding: "10px 14px", borderRadius: msg.sender === "officer" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: msg.sender === "officer" ? "var(--blue)" : "white", color: msg.sender === "officer" ? "white" : "var(--text)", fontSize: 14, lineHeight: 1.5, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: msg.sender === "officer" ? "none" : "1px solid var(--gray)" }}>
                                {msg.text}
                            </div>
                            <div style={{ fontSize: 10, color: "var(--gray-dark)", marginTop: 3, textAlign: msg.sender === "officer" ? "right" : "left" }}>
                                {msg.time}
                                {msg.sender === "client" && msg.method && (
                                    <span style={{ marginLeft: 6, background: "var(--bg-subtle)", padding: "1px 6px", borderRadius: 4, fontSize: 9, color: "var(--text-dim)" }}>
                                        {msg.method}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div style={{ padding: isMobile ? "8px 10px" : "10px 14px", background: "white", borderTop: "1px solid var(--gray)", display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                    <input value={textInput} onChange={e => setTextInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()} placeholder="Type your response..." style={{ flex: 1, border: "1px solid var(--gray)", borderRadius: 12, padding: "10px 14px", fontSize: 14, outline: "none", fontFamily: "inherit", color: "var(--text)", background: "white", minWidth: 0 }} />
                    <button onClick={handleSend} style={{ background: "var(--blue)", color: "white", border: "none", borderRadius: 12, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", flexShrink: 0 }}>Send</button>
                </div>
            </div>

            {/* Sidebar — desktop: side panel, mobile: slide-up overlay */}
            {isMobile ? (
                sidebarOpen && (
                    <>
                        <div onClick={() => setSidebarOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 10 }} />
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60%", background: "white", borderTop: "1px solid var(--gray)", borderRadius: "16px 16px 0 0", zIndex: 11, display: "flex", flexDirection: "column", boxShadow: "0 -4px 20px rgba(0,0,0,0.1)" }}>
                            <div style={{ padding: "8px 0", display: "flex", justifyContent: "center" }}>
                                <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--gray)" }} />
                            </div>
                            {sidebarContent}
                        </div>
                    </>
                )
            ) : (
                <div style={{ width: 260, borderLeft: "1px solid var(--gray)", background: "white", display: "flex", flexDirection: "column", flexShrink: 0 }}>
                    {sidebarContent}
                </div>
            )}
        </div>
    );
}
