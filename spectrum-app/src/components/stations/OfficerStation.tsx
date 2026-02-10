import { useState, useEffect, useRef } from "react";
import { useSpectrumStore } from "../../stores/useSpectrumStore";
import { AI_CLARIFICATIONS, OFFICER_RESOURCES } from "../../data/constants";
import type { SidebarTab } from "../../types";
import { formatTime } from "../../utils/time";

/** Officer-facing station with free-text input, AI-powered sidebar (clarifications, resources, client details). */
export function OfficerStation() {
    const { messages, addMessage, isConnected, clientInfo } = useSpectrumStore();
    const [textInput, setTextInput] = useState("");
    const [sidebarTab, setSidebarTab] = useState<SidebarTab>("clarify");
    const [showSimplified, setShowSimplified] = useState<Record<number, boolean>>({});
    const messagesEndRef = useRef<HTMLDivElement>(null);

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
    };

    return (
        <div style={{ display: "flex", height: "100%", fontFamily: "'DM Sans', sans-serif", background: "#F5F6FA" }}>
            {/* Main chat area */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                {/* Header */}
                <div style={{ background: "linear-gradient(135deg, #3B6FE0 0%, #5A8AF2 100%)", color: "white", padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 12px rgba(59,111,224,0.3)" }}>
                    <div>
                        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: "0.05em", textTransform: "uppercase" }}>Client</div>
                        <div style={{ fontSize: 15, fontWeight: 600 }}>{clientInfo.name}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ padding: "3px 10px", background: "rgba(255,255,255,0.2)", borderRadius: 12, fontSize: 11 }}>Session Active</div>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: isConnected ? "#6FE89F" : "#FF6B6B" }} />
                    </div>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
                    {messages.map((msg, i) => (
                        <div key={i} style={{ alignSelf: msg.sender === "officer" ? "flex-end" : "flex-start", maxWidth: "75%" }}>
                            <div style={{ padding: "10px 14px", borderRadius: msg.sender === "officer" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: msg.sender === "officer" ? "#3B6FE0" : "white", color: msg.sender === "officer" ? "white" : "#1a1a2e", fontSize: 14, lineHeight: 1.5, boxShadow: msg.sender === "officer" ? "0 2px 8px rgba(59,111,224,0.25)" : "0 1px 4px rgba(0,0,0,0.08)" }}>
                                {msg.text}
                            </div>
                            <div style={{ fontSize: 10, color: "#999", marginTop: 3, textAlign: msg.sender === "officer" ? "right" : "left" }}>
                                {msg.time}
                                {msg.sender === "client" && msg.method && (
                                    <span style={{ marginLeft: 6, background: "#E8E6F0", padding: "1px 6px", borderRadius: 4, fontSize: 9, color: "#666" }}>
                                        {msg.method}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div style={{ padding: "10px 14px", background: "white", borderTop: "1px solid #E8E6F0", display: "flex", gap: 8, alignItems: "center" }}>
                    <input value={textInput} onChange={e => setTextInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()} placeholder="Type your response..." style={{ flex: 1, border: "1px solid #ddd", borderRadius: 8, padding: "10px 14px", fontSize: 14, outline: "none", fontFamily: "inherit", color: "#333", background: "white" }} />
                    <button onClick={handleSend} style={{ background: "#3B6FE0", color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Send</button>
                </div>
            </div>

            {/* Sidebar */}
            <div style={{ width: 260, borderLeft: "1px solid #E0E4EC", background: "white", display: "flex", flexDirection: "column" }}>
                {/* Sidebar tabs */}
                <div style={{ display: "flex", borderBottom: "1px solid #E0E4EC" }}>
                    {([
                        { key: "clarify", icon: "❓", label: "AI Assist" },
                        { key: "resources", icon: "📋", label: "Resources" },
                        { key: "details", icon: "👤", label: "Client" },
                    ] as const).map(tab => (
                        <button key={tab.key} onClick={() => setSidebarTab(tab.key)}
                            style={{ flex: 1, padding: "10px 4px", border: "none", cursor: "pointer", background: sidebarTab === tab.key ? "#EBF0FF" : "transparent", borderBottom: sidebarTab === tab.key ? "2px solid #3B6FE0" : "2px solid transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 10, color: sidebarTab === tab.key ? "#3B6FE0" : "#999", fontWeight: sidebarTab === tab.key ? 600 : 400 }}>
                            <span style={{ fontSize: 16 }}>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Sidebar content */}
                <div style={{ flex: 1, overflowY: "auto", padding: 12 }}>
                    {sidebarTab === "clarify" && (
                        <div>
                            <div style={{ fontSize: 11, color: "#999", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Suggested Clarifications</div>
                            <div style={{ fontSize: 11, color: "#666", marginBottom: 12, padding: "8px 10px", background: "#F8F9FB", borderRadius: 8, borderLeft: "3px solid #3B6FE0" }}>AI-generated questions based on client's last message</div>
                            {clarifications.map((q, i) => (
                                <button key={i} onClick={() => handleClarificationClick(q)}
                                    style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 12px", marginBottom: 8, background: "#F8F9FB", border: "1px solid #E8E6F0", borderRadius: 8, cursor: "pointer", fontSize: 12, lineHeight: 1.5, color: "#333", transition: "all 0.15s" }}
                                    onMouseOver={e => { e.currentTarget.style.background = "#EBF0FF"; e.currentTarget.style.borderColor = "#3B6FE0"; }}
                                    onMouseOut={e => { e.currentTarget.style.background = "#F8F9FB"; e.currentTarget.style.borderColor = "#E8E6F0"; }}
                                >
                                    <span style={{ color: "#3B6FE0", marginRight: 4 }}>→</span> {q}
                                </button>
                            ))}
                        </div>
                    )}

                    {sidebarTab === "resources" && (
                        <div>
                            <div style={{ fontSize: 11, color: "#999", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Service Resources</div>
                            {OFFICER_RESOURCES.map((r, i) => (
                                <div key={i} style={{ marginBottom: 14, padding: 12, background: "#F8F9FB", borderRadius: 8, border: "1px solid #E8E6F0" }}>
                                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, color: "#1a1a2e" }}>{r.title}</div>
                                    <div style={{ fontSize: 11, lineHeight: 1.6, color: "#555" }}>
                                        {showSimplified[i] ? r.simplified : r.original}
                                    </div>
                                    <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                                        <button onClick={() => setShowSimplified(prev => ({ ...prev, [i]: !prev[i] }))} style={{ background: "#EBF0FF", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 10, color: "#3B6FE0", cursor: "pointer", fontWeight: 600 }}>
                                            {showSimplified[i] ? "← Original" : "⚡ Simplify"}
                                        </button>
                                        <button onClick={() => setTextInput(showSimplified[i] ? r.simplified : r.original)} style={{ background: "#E8E6F0", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 10, color: "#666", cursor: "pointer" }}>
                                            📋 Copy to chat
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {sidebarTab === "details" && (
                        <div>
                            <div style={{ fontSize: 11, color: "#999", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Client Information</div>
                            <div style={{ padding: 14, background: "#F8F9FB", borderRadius: 8, border: "1px solid #E8E6F0" }}>
                                {Object.entries(clientInfo).map(([key, val]) => (
                                    <div key={key} style={{ marginBottom: 10 }}>
                                        <div style={{ fontSize: 10, color: "#999", textTransform: "uppercase", letterSpacing: "0.04em" }}>{key}</div>
                                        <div style={{ fontSize: 13, color: "#1a1a2e", fontWeight: 500 }}>{val}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
