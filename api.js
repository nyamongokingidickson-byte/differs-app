export async function buyDiffers() {
  const res = await fetch("http://localhost:4000/trade/differs", {
    method: "POST",
    headers: { "Content-Type": "application/json" }
  })

  return res.json()
}
