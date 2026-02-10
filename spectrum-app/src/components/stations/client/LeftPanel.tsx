import React from "react";
import { useSpectrumStore } from "../../../stores/useSpectrumStore";
import styles from "./ClientStation.module.css";

export const LeftPanel = React.memo(function LeftPanel() {
    const clientInfo = useSpectrumStore(state => state.clientInfo);

    return (
        <div className={styles.leftPanel}>
            <div className={styles.clientHeader}>
                <div className={styles.sectionTitle} style={{ marginBottom: 4 }}>Client Context</div>
                <div className={styles.clientId}>{clientInfo.id}</div>
                <div className={styles.clientName}>{clientInfo.name}</div>
            </div>

            <div className={styles.contextSection}>
                <div>
                    <div className={styles.sectionTitle}>Current Status</div>
                    <div className={styles.statusIndicator}>
                        <span style={{ fontSize: 16 }}>🟡</span> Pending Documents
                    </div>
                </div>

                <div>
                    <div className={styles.sectionTitle} style={{ marginBottom: 12 }}>Active Cases</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <div className={styles.caseItem}>
                            <span style={{ fontSize: 16 }}>🏠</span> Apply for Flat
                        </div>
                        <div className={styles.caseItem}>
                            <span style={{ fontSize: 16 }}>💰</span> Housing Loan Eligibility
                        </div>
                    </div>
                </div>

                <div>
                    <div className={styles.sectionTitle} style={{ marginBottom: 12 }}>Recent Activity</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div className={styles.activityItem}>
                            <div className={styles.dot} style={{ background: "var(--green)" }} />
                            <div style={{ fontSize: 13, color: "var(--text)" }}>Eligibility checked</div>
                            <div style={{ fontSize: 11, color: "var(--text-dim)" }}>2 mins ago</div>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.dot} style={{ background: "var(--gray)" }} />
                            <div style={{ fontSize: 13, color: "var(--text)" }}>Address updated</div>
                            <div style={{ fontSize: 11, color: "var(--text-dim)" }}>Yesterday</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.footerActions}>
                <button className={styles.actionButton}>
                    Switch Topic
                </button>
                <button className={styles.linkButton}>
                    View Full Profile →
                </button>
            </div>
        </div>
    );
});

