// src/App.jsx
import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useTheme();

  const isLight = theme === "light";

  return (
    <div style={{
      backgroundColor: isLight ? "#ffffff" : "#121212",
      color: isLight ? "#111111" : "#ffffff",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease"
    }}>
      <h1 style={{ color: isLight ? "#000000" : "#ffffff", marginBottom: "20px" }}>
        Current Theme: {theme.toUpperCase()}
      </h1>
      <button 
        onClick={toggleTheme} 
        style={{ 
          padding: "12px 24px", 
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
          borderRadius: "6px",
          border: "none",
          backgroundColor: isLight ? "#121212" : "#ffffff",
          color: isLight ? "#ffffff" : "#121212"
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default App;