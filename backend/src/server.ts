import app from './app.js'
import { connectDatabase, disconnectDatabase } from './config/database.js'
import { env } from './config/env.js'

async function startServer(): Promise<void> {
  try {
    await connectDatabase()
  } catch (error) {
    if (env.NODE_ENV === 'production') {
      console.error('[server] Startup aborted: database connection failed.')
      process.exit(1)
    }
    console.warn('[server] Continuing without a database in development mode.')
  }

  const server = app.listen(env.PORT, () => {
    console.log(`[server] API ready at http://localhost:${env.PORT}/api`)
  })

  const shutdown = (signal: string): void => {
    console.log(`[server] Received ${signal}; shutting down.`)
    server.close(async () => {
      await disconnectDatabase()
      process.exit(0)
    })
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

void startServer()
