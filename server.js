import express from "express"
import cors from "cors"
import { manualDiffersTrade } from "./tradeController.js"

const app = express()
app.use(cors())
app.use(express.json())

app.post("/trade/differs", manualDiffersTrade)

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000")
})
import express from "express"
import cors from "cors"
import { manualDiffersTrade } from "./tradeController.js"

const app = express()
app.use(cors())
app.use(express.json())

app.post("/trade/differs", manualDiffersTrade)

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000")
})
