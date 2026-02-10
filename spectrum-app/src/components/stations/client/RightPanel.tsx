import React, { useState } from "react";
import { WORD_BANK, SCRIPTS } from "../../../data/constants";
import styles from "./ClientStation.module.css";

interface RightPanelProps {
    onInsert: (text: string, type: "word" | "script") => void;
}

export const RightPanel = React.memo(function RightPanel({ onInsert }: RightPanelProps) {
    const [activeTab, setActiveTab] = useStateProperty<"scripts" | "wordbank">("scripts");
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className={styles.rightPanel}>
            {/* Header / Tabs */}
            <div className={styles.panelHeader}>
                <button onClick={() => setActiveTab("scripts")}
                    className={styles.tabButton}
                    style={{
                        background: activeTab === "scripts" ? "white" : "var(--bg-subtle)",
                        borderBottom: activeTab === "scripts" ? "2px solid var(--blue)" : "2px solid transparent",
                        fontWeight: activeTab === "scripts" ? 600 : 500,
                        color: activeTab === "scripts" ? "var(--black)" : "var(--text-dim)"
                    }}>
                    Scripts
                </button>
                <button onClick={() => setActiveTab("wordbank")}
                    className={styles.tabButton}
                    style={{
                        background: activeTab === "wordbank" ? "white" : "var(--bg-subtle)",
                        borderBottom: activeTab === "wordbank" ? "2px solid var(--blue)" : "2px solid transparent",
                        fontWeight: activeTab === "wordbank" ? 600 : 500,
                        color: activeTab === "wordbank" ? "var(--black)" : "var(--text-dim)"
                    }}>
                    Word Bank
                </button>
            </div>

            {/* Search */}
            <div className={styles.searchContainer}>
                <input
                    placeholder="Search standard responses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                />
            </div>

            {/* Content */}
            <div className={styles.panelContent} style={{ gap: 20, padding: 16 }}>

                {/* Favorites */}
                {activeTab === "scripts" && (
                    <>
                        <div>
                            <div className={styles.sectionTitle} style={{ marginBottom: 10 }}>⭐ Favorites</div>
                            <div className={styles.scriptsList}>
                                <button onClick={() => onInsert("Let me explain the eligibility criteria.", "script")}
                                    className={styles.scriptButton}>
                                    Eligibility explanation
                                </button>
                                <button onClick={() => onInsert("Here are the next steps for your application.", "script")}
                                    className={styles.scriptButton}>
                                    Next steps summary
                                </button>
                            </div>
                        </div>

                        {Object.entries(SCRIPTS).map(([category, scripts]) => (
                            <div key={category}>
                                <div className={styles.sectionTitle} style={{ marginBottom: 10 }}>{category}</div>
                                <div className={styles.scriptsList}>
                                    {scripts
                                        .filter(s => s.text.toLowerCase().includes(searchQuery.toLowerCase()))
                                        .map((s, i) => (
                                            <button key={i} onClick={() => onInsert(s.text, "script")}
                                                className={styles.scriptButton}
                                            >
                                                <span style={{ fontSize: 16 }}>{s.icon}</span>
                                                <span>{s.text}</span>
                                            </button>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </>
                )}

                {activeTab === "wordbank" && (
                    <>
                        {Object.entries(WORD_BANK).map(([category, words]) => (
                            <div key={category}>
                                <div className={styles.sectionTitle} style={{ marginBottom: 10 }}>{category}</div>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                    {words
                                        .filter(w => w.toLowerCase().includes(searchQuery.toLowerCase()))
                                        .map((word, i) => (
                                            <button key={i} onClick={() => onInsert(word, "word")}
                                                className={styles.wordButton}
                                            >
                                                {word}
                                            </button>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </>
                )}
            </div>
        </div>
    );
});

function useStateProperty<T>(initial: T) {
    const [value, setValue] = useState(initial);
    return [value, setValue] as const;
}
