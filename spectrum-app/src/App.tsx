import { useSpectrumStore } from './stores/useSpectrumStore';
import { ClientStation } from './components/stations/ClientStation';
import { OfficerStation } from './components/stations/OfficerStation';
import { ReflectionStation } from './components/stations/ReflectionStation';
import { useIsMobile } from './hooks/useIsMobile';
import './App.css';

function App() {
  const { currentStation, setStation, resetSession, messages } = useSpectrumStore();
  const isMobile = useIsMobile();

  return (
    <div style={{ width: "100vw", height: "100dvh", overflow: "hidden" }}>
      {currentStation === 'home' && (
        <div style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg)",
          color: "var(--text)",
          fontFamily: "'Inter', sans-serif",
          padding: isMobile ? "0 20px" : 0
        }}>
          <h1 style={{ fontSize: isMobile ? "2.2rem" : "3rem", marginBottom: "0.5rem", color: "var(--black)", fontWeight: 700 }}>SPECTRUM</h1>
          <p style={{ color: "var(--text-dim)", marginBottom: isMobile ? "2rem" : "3rem", textAlign: "center" }}>DIS 2026 Interactivity Prototype</p>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: isMobile ? "1rem" : "1.5rem", width: isMobile ? "100%" : "auto", maxWidth: 600 }}>
            <button onClick={() => setStation('client')} style={{ padding: isMobile ? "1.2rem" : "2rem", display: "flex", flexDirection: isMobile ? "row" : "column", alignItems: "center", gap: isMobile ? "0.75rem" : "1rem", background: "var(--bg)", border: "1px solid var(--gray)", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s", color: "var(--text)" }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <span style={{ fontSize: isMobile ? "1.8rem" : "2.5rem" }}>📱</span>
              <div style={{ textAlign: isMobile ? "left" : "center" }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 600, display: "block" }}>Client Station</span>
                <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>Service Seeker</span>
              </div>
            </button>

            <button onClick={() => setStation('officer')} style={{ padding: isMobile ? "1.2rem" : "2rem", display: "flex", flexDirection: isMobile ? "row" : "column", alignItems: "center", gap: isMobile ? "0.75rem" : "1rem", background: "var(--bg)", border: "1px solid var(--gray)", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s", color: "var(--text)" }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <span style={{ fontSize: isMobile ? "1.8rem" : "2.5rem" }}>💻</span>
              <div style={{ textAlign: isMobile ? "left" : "center" }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 600, display: "block" }}>Officer Station</span>
                <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>Service Provider</span>
              </div>
            </button>

            <button onClick={() => setStation('reflection')} style={{ padding: isMobile ? "1.2rem" : "2rem", display: "flex", flexDirection: isMobile ? "row" : "column", alignItems: "center", gap: isMobile ? "0.75rem" : "1rem", background: "var(--bg)", border: "1px solid var(--gray)", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s", color: "var(--text)" }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <span style={{ fontSize: isMobile ? "1.8rem" : "2.5rem" }}>🪞</span>
              <div style={{ textAlign: isMobile ? "left" : "center" }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 600, display: "block" }}>Reflection Station</span>
                <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>Analysis View</span>
              </div>
            </button>
          </div>

          <div style={{ marginTop: isMobile ? "2rem" : "3rem", display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
            <div style={{ padding: "0.5rem 1rem", background: "var(--bg-subtle)", borderRadius: "20px", fontSize: "0.8rem", color: "var(--text-dim)" }}>
              {messages.length} messages in session
            </div>
            {messages.length > 0 && (
              <button
                onClick={resetSession}
                style={{ padding: "0.5rem 1rem", background: "rgba(232,90,60,0.1)", color: "var(--orange)", borderRadius: "20px", fontSize: "0.8rem", border: "none", cursor: "pointer" }}
              >
                Reset Session
              </button>
            )}
          </div>
        </div>
      )}

      {currentStation !== 'home' && (
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
          {/* Navigation Bar */}
          <div style={{ height: "60px", background: "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", padding: "0 1.5rem", justifyContent: "space-between", borderBottom: "1px solid var(--gray)", flexShrink: 0, zIndex: 10 }}>
            <div style={{ color: "var(--black)", fontWeight: 600, fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ color: currentStation === 'client' ? "var(--yellow)" : currentStation === 'officer' ? "var(--blue)" : "var(--orange)", fontSize: "1.2em" }}>●</span>
              {currentStation.charAt(0).toUpperCase() + currentStation.slice(1)} View
            </div>
            <button onClick={() => setStation('home')} style={{ background: "transparent", border: "1px solid var(--gray)", borderRadius: "8px", padding: "6px 12px", color: "var(--text-dim)", fontSize: "0.8rem", cursor: "pointer", transition: "all 0.2s", fontWeight: 500 }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "var(--gray-dark)"; e.currentTarget.style.color = "var(--text)"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "var(--gray)"; e.currentTarget.style.color = "var(--text-dim)"; }}>
              ✕ Exit to Menu
            </button>
          </div>

          {/* Station Content */}
          <div style={{ flex: 1, overflow: "hidden" }}>
            {currentStation === 'client' && <ClientStation />}
            {currentStation === 'officer' && <OfficerStation />}
            {currentStation === 'reflection' && <ReflectionStation />}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
