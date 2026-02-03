import { placeDiffersTrade } from "./deriv.js"

let tradeLock = false   // prevents double-click trades

export async function manualDiffersTrade(req, res) {
  if (tradeLock) {
    return res.status(429).json({ error: "Trade already in progress" })
  }

  tradeLock = true

  try {
    const result = await placeDiffersTrade({
      token: "PUT_YOUR_DERIV_API_TOKEN_HERE",
      amount: 1,
      symbol: "R_25"
    })

    res.json({ success: true, trade: result })
  } catch (err) {
    res.status(500).json({ error: err.message })
  } finally {
    setTimeout(() => {
      tradeLock = false
    }, 1500) // 1.5s cooldown
  }
}
