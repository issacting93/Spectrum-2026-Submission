import { useState } from "react";
import { useSpectrumStore } from "../../stores/useSpectrumStore";

/** Reflection station that reveals the power asymmetry between client and officer after a conversation. */
export function ReflectionStation() {
    const { messages } = useSpectrumStore();
    const [revealStage, setRevealStage] = useState(0);

    const clientMsgs = messages.filter(m => m.sender === "client");
    const scriptMsgs = clientMsgs.filter(m => m.method === "script" || m.method === "quick");
    const composedMsgs = clientMsgs.filter(m => m.method === "composed");
    const typedMsgs = clientMsgs.filter(m => m.method === "typed");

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
        <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#0D0D1A", fontFamily: "'Instrument Serif', 'Georgia', serif", color: "#E8E6F0" }}>
            {/* Header */}
            <div style={{ padding: "28px 32px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F0886C", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
                    Reflection · Stage {revealStage + 1} of {stages.length}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <div>
                        <h2 style={{ fontSize: 28, fontWeight: 400, margin: 0, lineHeight: 1.2, color: "white" }}>
                            {stages[revealStage].title}
                        </h2>
                        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", margin: "6px 0 0", fontFamily: "'DM Sans', sans-serif" }}>
                            {stages[revealStage].subtitle}
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                        <button disabled={revealStage === 0} onClick={() => setRevealStage(p => p - 1)}
                            style={{ background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", cursor: revealStage === 0 ? "not-allowed" : "pointer", opacity: revealStage === 0 ? 0.5 : 1 }}>
                            Previous
                        </button>
                        <button disabled={revealStage === stages.length - 1} onClick={() => setRevealStage(p => p + 1)}
                            style={{ background: "#F0886C", color: "#0D0D1A", border: "none", cursor: revealStage === stages.length - 1 ? "not-allowed" : "pointer", opacity: revealStage === stages.length - 1 ? 0.5 : 1 }}>
                            Next Stage
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
                {revealStage === 0 && (
                    <div>
                        {messages.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "60px 20px", color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
                                <div style={{ fontSize: 40, marginBottom: 16 }}>🪞</div>
                                Complete a conversation in the Client and Officer stations to see the reflection analysis.
                                <br /><br />
                                <span style={{ fontSize: 12 }}>The reflection will reveal what each participant could and couldn't see.</span>
                            </div>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {messages.map((msg, i) => (
                                    <div key={i} style={{ display: "flex", gap: 12, flexDirection: msg.sender === "officer" ? "row-reverse" : "row" }}>
                                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: msg.sender === "client" ? "#5B4FC4" : "#3B6FE0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, }}>
                                            {msg.sender === "client" ? "C" : "O"}
                                        </div>
                                        <div style={{ padding: "10px 16px", background: "rgba(255,255,255,0.05)", borderRadius: 12, maxWidth: "70%", fontSize: 14, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>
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
                        <div style={{ padding: 20, background: "rgba(91,79,196,0.1)", borderRadius: 12, border: "1px solid rgba(91,79,196,0.2)", marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
                            <div style={{ fontSize: 13, color: "#B8B0E0", marginBottom: 12 }}>
                                The Client had to communicate through:
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                                <div style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: 28, fontWeight: 400, color: "white", fontFamily: "'Instrument Serif', serif" }}>{scriptMsgs.length}</div>
                                    <div style={{ fontSize: 11, color: "#888" }}>Pre-written scripts</div>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: 28, fontWeight: 400, color: "white", fontFamily: "'Instrument Serif', serif" }}>{composedMsgs.length}</div>
                                    <div style={{ fontSize: 11, color: "#888" }}>Word bank compositions</div>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: 28, fontWeight: 400, color: "white", fontFamily: "'Instrument Serif', serif" }}>{typedMsgs.length}</div>
                                    <div style={{ fontSize: 11, color: "#888" }}>Free-typed messages</div>
                                </div>
                            </div>
                        </div>

                        <div style={{ fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans', sans-serif" }}>
                            {clientMsgs.length > 0 ? (
                                <>
                                    The client's messages were not spontaneous expressions — they were assembled from constrained options. {scriptMsgs.length > 0 && `${scriptMsgs.length} message(s) came from pre-written scripts that limit expression to anticipated scenarios.`}
                                    {composedMsgs.length > 0 && ` ${composedMsgs.length} message(s) were composed by tapping individual words from a categorized word bank.`}
                                    {typedMsgs.length > 0 && ` Only ${typedMsgs.length} message(s) were freely typed.`}
                                </>
                            ) : (
                                "Send some messages in the Client station to see how input methods constrain expression."
                            )}
                        </div>

                        {clientMsgs.length > 0 && (
                            <div style={{ marginTop: 24 }}>
                                <div style={{ fontSize: 11, color: "#F0886C", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
                                    Message Composition Methods
                                </div>
                                {clientMsgs.map((msg, i) => (
                                    <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10, padding: "10px 14px", background: "rgba(255,255,255,0.03)", borderRadius: 8, borderLeft: `3px solid ${msg.method === "typed" ? "#6FE89F" : msg.method === "composed" ? "#F0C86C" : "#F0886C"}` }}>
                                        <div style={{ fontSize: 9, padding: "2px 8px", borderRadius: 4, background: msg.method === "typed" ? "rgba(111,232,159,0.15)" : msg.method === "composed" ? "rgba(240,200,108,0.15)" : "rgba(240,136,108,0.15)", color: msg.method === "typed" ? "#6FE89F" : msg.method === "composed" ? "#F0C86C" : "#F0886C", textTransform: "uppercase", letterSpacing: "0.1em", flexShrink: 0, fontFamily: "'DM Sans', sans-serif" }}>
                                            {msg.method}
                                        </div>
                                        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans', sans-serif" }}>
                                            "{msg.text}"
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {revealStage === 2 && (
                    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        <div style={{ padding: 20, background: "rgba(59,111,224,0.1)", borderRadius: 12, border: "1px solid rgba(59,111,224,0.2)", marginBottom: 20 }}>
                            <div style={{ fontSize: 13, color: "#8AADFF", marginBottom: 8 }}>
                                The Officer had access to tools the Client never saw:
                            </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <div style={{ padding: 16, background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>🤖</span>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "white" }}>AI Clarification Engine</span>
                                </div>
                                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
                                    Every ambiguous client message triggered AI-generated interpretation suggestions. The officer could select from pre-formulated clarification questions — framing the client's intent before the client could clarify for themselves.
                                </div>
                            </div>

                            <div style={{ padding: 16, background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>📚</span>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "white" }}>Institutional Knowledge Base</span>
                                </div>
                                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
                                    Officers had searchable access to policy documents, with AI-powered simplification. They controlled what information to share and how to frame it.
                                </div>
                            </div>

                            <div style={{ padding: 16, background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <span style={{ fontSize: 18 }}>👤</span>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "white" }}>Client Profile Data</span>
                                </div>
                                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
                                    The officer could see the client's name, demographics, and service history — information the client didn't choose to share in this conversation.
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {revealStage === 3 && (
                    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
                            <div style={{ padding: 20, borderRadius: 12, background: "rgba(91,79,196,0.1)", border: "1px solid rgba(91,79,196,0.2)" }}>
                                <div style={{ fontSize: 10, color: "#B8B0E0", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 8 }}>
                                    Client Could
                                </div>
                                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
                                    Tap pre-set words<br />
                                    Use scripted phrases<br />
                                    Type freely (slowly/buried)<br />
                                    Use quick actions<br />
                                </div>
                            </div>
                            <div style={{ padding: 20, borderRadius: 12, background: "rgba(59,111,224,0.1)", border: "1px solid rgba(59,111,224,0.2)" }}>
                                <div style={{ fontSize: 10, color: "#8AADFF", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 8 }}>
                                    Officer Could
                                </div>
                                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
                                    Type freely (fast)<br />
                                    Use AI to interpret client<br />
                                    Search policy databases<br />
                                    Access client's personal data<br />
                                    Simplify language with AI<br />
                                    Control conversation logging<br />
                                </div>
                            </div>
                        </div>

                        <div style={{ padding: 24, borderRadius: 12, background: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
                            <h3 style={{ fontSize: 20, fontWeight: 400, color: "white", marginBottom: 12, fontFamily: "'Instrument Serif', serif" }}>
                                Interactional Cartography Reflection
                            </h3>
                            <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.6)", marginBottom: 24 }}>
                                The interface didn't just facilitate communication—it structured the relationship. The client was constrained to "slots" defined by the system, while the officer was empowered with "views" that rendered the client legible.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
