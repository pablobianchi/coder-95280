import express from 'express'
import cookieParser from 'cookie-parser'

import passport from './config/passport.config.js'

import healthRoutes from './routes/health.routes.js'
import sessionRoutes from './routes/session.routes.js'
import eventRoutes from './routes/event.routes.js'
import categoriesRoutes from './routes/categories.routes.js'

import { errorHandler } from './middlewares/error.middleware.js'

const app = express()

app.use( express.json())
app.use(cookieParser())


app.use(passport.initialize())
// app.use(passport.session())

app.use('/api/health', healthRoutes)
app.use('/api/sessions', sessionRoutes )
app.use('/api/events', eventRoutes )
app.use('/api/categories', categoriesRoutes)

// Siempre al final
app.use(errorHandler)

export default app;