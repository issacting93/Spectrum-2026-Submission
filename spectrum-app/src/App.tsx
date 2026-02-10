import { useSpectrumStore } from './stores/useSpectrumStore';
import { ClientStation } from './components/stations/ClientStation';
import { OfficerStation } from './components/stations/OfficerStation';
import { ReflectionStation } from './components/stations/ReflectionStation';
import './App.css';

function App() {
  const { currentStation, setStation, resetSession, messages } = useSpectrumStore();

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
      {currentStation === 'home' && (
        <div style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#1a1a2e",
          color: "white",
          fontFamily: "'DM Sans', sans-serif"
        }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem", background: "linear-gradient(135deg, #6FE89F 0%, #3B6FE0 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>SPECTRUM</h1>
          <p style={{ opacity: 0.6, marginBottom: "3rem" }}>DIS 2026 Interactivity Prototype</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }}>
            <button onClick={() => setStation('client')} style={{ padding: "2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s" }}>
              <span style={{ fontSize: "2.5rem" }}>📱</span>
              <span style={{ fontSize: "1.1rem", fontWeight: 600 }}>Client Station</span>
              <span style={{ fontSize: "0.8rem", opacity: 0.5 }}>Service Seeker</span>
            </button>

            <button onClick={() => setStation('officer')} style={{ padding: "2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s" }}>
              <span style={{ fontSize: "2.5rem" }}>💻</span>
              <span style={{ fontSize: "1.1rem", fontWeight: 600 }}>Officer Station</span>
              <span style={{ fontSize: "0.8rem", opacity: 0.5 }}>Service Provider</span>
            </button>

            <button onClick={() => setStation('reflection')} style={{ padding: "2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s" }}>
              <span style={{ fontSize: "2.5rem" }}>🪞</span>
              <span style={{ fontSize: "1.1rem", fontWeight: 600 }}>Reflection Station</span>
              <span style={{ fontSize: "0.8rem", opacity: 0.5 }}>Analysis View</span>
            </button>
          </div>

          <div style={{ marginTop: "3rem", display: "flex", gap: "1rem" }}>
            <div style={{ padding: "0.5rem 1rem", background: "rgba(255,255,255,0.1)", borderRadius: "20px", fontSize: "0.8rem" }}>
              {messages.length} messages in session
            </div>
            {messages.length > 0 && (
              <button
                onClick={resetSession}
                style={{ padding: "0.5rem 1rem", background: "rgba(240, 136, 108, 0.2)", color: "#F0886C", borderRadius: "20px", fontSize: "0.8rem", border: "none" }}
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
          <div style={{ height: "40px", background: "#1a1a2e", display: "flex", alignItems: "center", padding: "0 1rem", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ color: "white", fontWeight: 600, fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: currentStation === 'client' ? "#7B6FD4" : currentStation === 'officer' ? "#3B6FE0" : "#F0886C" }}>●</span>
              {currentStation.charAt(0).toUpperCase() + currentStation.slice(1)} View
            </div>
            <button onClick={() => setStation('home')} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", cursor: "pointer" }}>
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
