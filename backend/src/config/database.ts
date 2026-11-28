import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDatabase(): Promise<void> {
  if (!env.MONGODB_URI) {
    console.warn('[database] MONGODB_URI is not set; skipping database connection.')
    return
  }

  try {
    await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10_000 })
    console.log('[database] Connected to MongoDB')
  } catch (error) {
    console.error('[database] Failed to connect to MongoDB:', error)
    throw error
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect()
}
