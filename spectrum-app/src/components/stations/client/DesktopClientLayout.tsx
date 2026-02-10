import { useState, useCallback } from "react";
import { LeftPanel } from "./LeftPanel";
import { CenterPanel } from "./CenterPanel";
import { RightPanel } from "./RightPanel";
import styles from "./ClientStation.module.css";

export function DesktopClientLayout() {
    const [composedText, setComposedText] = useState("");

    const handleInsert = useCallback((text: string) => {
        setComposedText((prev) => {
            const separator = prev.length > 0 && !prev.endsWith(" ") ? " " : "";
            return prev + separator + text;
        });
    }, []);

    return (
        <div className={styles.layoutContainer}>
            <LeftPanel />
            <CenterPanel composedText={composedText} setComposedText={setComposedText} />
            <RightPanel onInsert={handleInsert} />
        </div>
    );
}

