import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware } from '@clerk/express'
import { serve } from "inngest/express"
import { inngest, functions } from './inngest/index.js'
import listingRouter from './routes/listing.route.js'
import chatRouter from './routes/chat.route.js'

const app = express()
const port = process.env.PORT || 4000

// middlewares
app.use(express.json())
app.use(cors())

app.use(clerkMiddleware())

// PUBLIC ROUTES FIRST
app.get("/", (req, res) => {
    res.send('server is live')
})

// Public listing route works here:
app.use('/api/listing', listingRouter)



app.use("/api/inngest", serve({ client: inngest, functions }))
app.use('/api/chat', chatRouter)

app.listen(port, () => console.log(`Server running on port ${port}`))
