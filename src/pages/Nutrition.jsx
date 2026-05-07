import { useNavigate } from "react-router-dom"

function Nutrition() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "24px",
          padding: "10px 18px",
          borderRadius: "999px",
          border: "1px solid #ddd",
          backgroundColor: "#fff",
          cursor: "pointer"
        }}
      >
        ← Back Home
      </button>

      <h1>Nutrition Page</h1>
      <p>This is where your full nutrition guide will go.</p>
    </div>
  )
}

export default Nutrition