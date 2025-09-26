import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const PORT = process.env.PORT || 3000
const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully ✅")

    // Start server only after DB is connected
    app.listen(PORT, () => 
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    )
  })
  .catch((err) => console.error("MongoDB Error Occurred ❌: ", err))
