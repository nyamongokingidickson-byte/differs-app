import WebSocket from "ws"

const DERIV_WS = "wss://ws.derivws.com/websockets/v3?app_id=1089"

export function placeDiffersTrade({ token, amount, symbol }) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(DERIV_WS)

    ws.on("open", () => {
      ws.send(JSON.stringify({ authorize: token }))
    })

    ws.on("message", msg => {
      const data = JSON.parse(msg)

      if (data.msg_type === "authorize") {
        ws.send(JSON.stringify({
          buy: 1,
          price: amount,
          parameters: {
            amount,
            basis: "stake",
            contract_type: "DIGITDIFF",
            currency: "USD",
            duration: 1,
            duration_unit: "t",
            symbol
          }
        }))
      }

      if (data.msg_type === "buy") {
        resolve(data.buy)
        ws.close()
      }

      if (data.error) {
        reject(data.error)
        ws.close()
      }
    })
  })
}
