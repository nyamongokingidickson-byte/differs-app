import { buyDiffers } from "./api"
import { useState } from "react"

export default function App() {
  const [status, setStatus] = useState("IDLE")

  async function handleTouch() {
    setStatus("PLACING TRADE...")
    try {
      const res = await buyDiffers()
      setStatus("TRADE PLACED ✅")
    } catch {
      setStatus("ERROR ❌")
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>DIFFERS MANUAL TOUCH</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 60px)", gap: 10 }}>
        {[0,1,2,3,4,5,6,7,8,9].map(d => (
          <button
            key={d}
            onClick={handleTouch}
            style={{ height: 60, fontSize: 18 }}
          >
            {d}
          </button>
        ))}
      </div>

      <p>Status: {status}</p>
    </div>
  )
}
