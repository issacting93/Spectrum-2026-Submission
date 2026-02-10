import { useState } from "react";
import { useSpectrumStore } from "../../stores/useSpectrumStore";
import { useIsMobile } from "../../hooks/useIsMobile";

/** Reflection station that reveals the power asymmetry between client and officer after a conversation. */
export function ReflectionStation() {
    const { messages } = useSpectrumStore();
    const [revealStage, setRevealStage] = useState(0);
    const isMobile = useIsMobile();

    const clientMsgs = messages.filter(m => m.sender === "client");
    const scriptMsgs = clientMsgs.filter(m => m.method === "script" || m.method === "quick");
    const composedMsgs = clientMsgs.filter(m => m.method === "composed");
    const typedMsgs = clientMsgs.filter(m => m.method === "typed");

    const px = isMobile ? 16 : 32;

    const stages = [
        {
            title: "The Conversation",
            subtitle: "What both participants saw",
        },
        {
            title: "The Client's Constraints",
            subtitle: "How messages were actually composed",
        },
        {
            title: "The Officer's Advantages",
            subtitle: "What only the officer could see",
        },
        {
            title: "The Asymmetry",
            subtitle: "Who had power in this conversation?",
        },
    ];

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-subtle)", fontFamily: "'Inter', sans-serif", color: "var(--text)" }}>
            {/* Header */}
            <div style={{ padding: `${isMobile ? 20 : 24}px ${px}px`, borderBottom: "1px solid var(--gray)", flexShrink: 0, background: "rgba(255,255,255,0.5)", backdropFilter: "blur(8px)" }}>
                <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--orange)", marginBottom: 8, fontWeight: 600 }}>
                    Reflection · Stage {revealStage + 1} of {stages.length}
                </div>
                <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "flex-end", gap: isMobile ? 12 : 0 }}>
                    <div>
                        <h2 style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, margin: 0, lineHeight: 1.2, color: "var(--black)", letterSpacing: "-0.02em" }}>
                            {stages[revealStage].title}
                        </h2>
                        <p style={{ fontSize: 14, color: "var(--text-dim)", margin: "6px 0 0" }}>
                            {stages[revealStage].subtitle}
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                        <button disabled={revealStage === 0} onClick={() => setRevealStage(p => p - 1)}
                            style={{ background: "white", color: "var(--text)", border: "1px solid var(--gray)", borderRadius: 12, padding: "8px 16px", fontSize: 13, cursor: revealStage === 0 ? "not-allowed" : "pointer", opacity: revealStage === 0 ? 0.5 : 1, transition: "all 0.2s", fontWeight: 500, boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
                            onMouseOver={e => { if (revealStage !== 0) e.currentTarget.style.borderColor = "var(--gray-dark)"; }}
                            onMouseOut={e => { if (revealStage !== 0) e.currentTarget.style.borderColor = "var(--gray)"; }}>
                            Previous
                        </button>
                        <button disabled={revealStage === stages.length - 1} onClick={() => setRevealStage(p => p + 1)}
                            style={{ background: "var(--black)", color: "white", border: "none", borderRadius: 12, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: revealStage === stages.length - 1 ? "not-allowed" : "pointer", opacity: revealStage === stages.length - 1 ? 0.5 : 1, transition: "all 0.2s", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                            onMouseOver={e => { if (revealStage !== stages.length - 1) e.currentTarget.style.transform = "translateY(-1px)"; }}
                            onMouseOut={e => { if (revealStage !== stages.length - 1) e.currentTarget.style.transform = "translateY(0)"; }}>
                            Next Stage
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: "auto", padding: `${isMobile ? 16 : 24}px ${px}px` }}>
                {revealStage === 0 && (
                    <div>
                        {messages.length === 0 ? (
                            <div style={{ textAlign: "center", padding: isMobile ? "40px 16px" : "60px 20px", color: "var(--text-dim)", fontSize: 14 }}>
                                <div style={{ fontSize: 40, marginBottom: 16, filter: "grayscale(1)" }}>🪞</div>
                                Complete a conversation in the Client and Officer stations to see the reflection analysis.
                                <br /><br />
                                <span style={{ fontSize: 12, opacity: 0.8 }}>The reflection will reveal what each participant could and couldn't see.</span>
                            </div>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {messages.map((msg, i) => (
                                    <div key={i} style={{ display: "flex", gap: isMobile ? 8 : 12, flexDirection: msg.sender === "officer" ? "row-reverse" : "row" }}>
                                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: msg.sender === "client" ? "var(--yellow)" : "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, color: msg.sender === "client" ? "var(--black)" : "white", fontWeight: 600 }}>
                                            {msg.sender === "client" ? "C" : "O"}
                                        </div>
                                        <div style={{ padding: "10px 16px", background: msg.sender === "officer" ? "var(--blue)" : "white", color: msg.sender === "officer" ? "white" : "var(--text)", borderRadius: 12, maxWidth: isMobile ? "80%" : "70%", fontSize: 14, lineHeight: 1.6, border: msg.sender === "officer" ? "none" : "1px solid var(--gray)", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {revealStage === 1 && (
                    <div>
                        <div style={{ padding: isMobile ? 14 : 20, background: "white", borderRadius: 12, border: "1px solid var(--gray)", marginBottom: 20, boxShadow: "var(--card-shadow)" }}>
                            <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 12, fontWeight: 500 }}>
                                The Client had to communicate through:
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                                <div style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, color: "var(--black)" }}>{scriptMsgs.length}</div>
                                    <div style={{ fontSize: 11, color: "var(--gray-dark)" }}>Pre-written scripts</div>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, color: "var(--black)" }}>{composedMsgs.length}</div>
                                    <div style={{ fontSize: 11, color: "var(--gray-dark)" }}>Word bank compositions</div>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, color: "var(--black)" }}>{typedMsgs.length}</div>
                                    <div style={{ fontSize: 11, color: "var(--gray-dark)" }}>Free-typed messages</div>
                                </div>
                            </div>
                        </div>

                        <div style={{ fontSize: isMobile ? 14 : 15, lineHeight: 1.8, color: "var(--gray-dark)" }}>
                            {clientMsgs.length > 0 ? (
                                <>
                                    The client's messages were not spontaneous expressions — they were assembled from constrained options. {scriptMsgs.length > 0 && <span style={{ color: "var(--black)", fontWeight: 500 }}>{scriptMsgs.length} message(s) came from pre-written scripts that limit expression to anticipated scenarios.</span>}
                                    {composedMsgs.length > 0 && <span style={{ color: "var(--black)", fontWeight: 500 }}> {composedMsgs.length} message(s) were composed by tapping individual words from a categorized word bank.</span>}
                                    {typedMsgs.length > 0 && <span style={{ color: "var(--black)", fontWeight: 500 }}> Only {typedMsgs.length} message(s) were freely typed.</span>}
                                </>
                            ) : (
                                "Send some messages in the Client station to see how input methods constrain expression."
                            )}
                        </div>

                        {clientMsgs.length > 0 && (
                            <div style={{ marginTop: 24 }}>
                                <div style={{ fontSize: 11, color: "var(--orange)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontWeight: 600 }}>
                                    Message Composition Methods
                                </div>
                                {clientMsgs.map((msg, i) => (
                                    <div key={i} style={{ display: "flex", gap: isMobile ? 8 : 12, alignItems: "flex-start", marginBottom: 10, padding: isMobile ? "8px 10px" : "10px 14px", background: "white", borderRadius: 8, borderLeft: `3px solid ${msg.method === "typed" ? "#22c55e" : msg.method === "composed" ? "#f5c542" : "#e85a3c"}`, borderTop: "1px solid var(--gray)", borderRight: "1px solid var(--gray)", borderBottom: "1px solid var(--gray)", boxShadow: "0 1px 2px rgba(0,0,0,0.02)" }}>
                                        <div style={{ fontSize: 9, padding: "2px 8px", borderRadius: 4, background: msg.method === "typed" ? "rgba(34,197,94,0.1)" : msg.method === "composed" ? "rgba(245,197,66,0.1)" : "rgba(232,90,60,0.1)", color: msg.method === "typed" ? "var(--green)" : msg.method === "composed" ? "#d4a017" : "var(--orange)", textTransform: "uppercase", letterSpacing: "0.1em", flexShrink: 0, fontWeight: 600 }}>
                                            {msg.method}
                                        </div>
                                        <div style={{ fontSize: 13, color: "var(--text)" }}>
                                            "{msg.text}"
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {revealStage === 2 && (
                    <div>
                        <div style={{ padding: isMobile ? 14 : 20, background: "white", borderRadius: 12, border: "1px solid var(--gray)", marginBottom: 20, boxShadow: "var(--card-shadow)" }}>
                            <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 8, fontWeight: 500 }}>
                                The Officer had access to tools the Client never saw:
                            </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <div style={{ padding: isMobile ? 12 : 16, background: "white", borderRadius: 12, border: "1px solid var(--gray)", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>🤖</span>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--black)" }}>AI Clarification Engine</span>
                                </div>
                                <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.6 }}>
                                    Every ambiguous client message triggered AI-generated interpretation suggestions. The officer could select from pre-formulated clarification questions — framing the client's intent before the client could clarify for themselves.
                                </div>
                            </div>

                            <div style={{ padding: isMobile ? 12 : 16, background: "white", borderRadius: 12, border: "1px solid var(--gray)", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>📚</span>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--black)" }}>Institutional Knowledge Base</span>
                                </div>
                                <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.6 }}>
                                    Officers had searchable access to policy documents, with AI-powered simplification. They controlled what information to share and how to frame it.
                                </div>
                            </div>

                            <div style={{ padding: isMobile ? 12 : 16, background: "white", borderRadius: 12, border: "1px solid var(--gray)", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>👤</span>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--black)" }}>Client Profile Data</span>
                                </div>
                                <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.6 }}>
                                    The officer could see the client's name, demographics, and service history — information the client didn't choose to share in this conversation.
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {revealStage === 3 && (
                    <div>
                        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 12 : 20, marginBottom: isMobile ? 20 : 28 }}>
                            <div style={{ padding: isMobile ? 14 : 20, borderRadius: 12, background: "white", border: "1px solid rgba(245,197,66,0.3)", boxShadow: "0 2px 8px rgba(245,197,66,0.05)" }}>
                                <div style={{ fontSize: 10, color: "#d4a017", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontWeight: 700 }}>
                                    Client Could
                                </div>
                                <div style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.8 }}>
                                    Tap pre-set words<br />
                                    Use scripted phrases<br />
                                    Type freely (slowly/buried)<br />
                                    Use quick actions<br />
                                </div>
                            </div>
                            <div style={{ padding: isMobile ? 14 : 20, borderRadius: 12, background: "white", border: "1px solid rgba(66,90,245,0.3)", boxShadow: "0 2px 8px rgba(66,90,245,0.05)" }}>
                                <div style={{ fontSize: 10, color: "var(--blue)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontWeight: 700 }}>
                                    Officer Could
                                </div>
                                <div style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.8 }}>
                                    Type freely (fast)<br />
                                    Use AI to interpret client<br />
                                    Search policy databases<br />
                                    Access client's personal data<br />
                                    Simplify language with AI<br />
                                    Control conversation logging<br />
                                </div>
                            </div>
                        </div>

                        <div style={{ padding: isMobile ? 16 : 24, borderRadius: 12, background: "white", border: "1px solid var(--gray)", textAlign: "center", boxShadow: "var(--card-shadow)" }}>
                            <h3 style={{ fontSize: isMobile ? 18 : 20, fontWeight: 700, color: "var(--black)", marginBottom: 12 }}>
                                Interactional Cartography Reflection
                            </h3>
                            <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text)", marginBottom: isMobile ? 16 : 24 }}>
                                The interface didn't just facilitate communication—it structured the relationship. The client was constrained to "slots" defined by the system, while the officer was empowered with "views" that rendered the client legible.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
