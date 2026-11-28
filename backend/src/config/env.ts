import { config as loadEnv } from 'dotenv'
import { z } from 'zod'

loadEnv({ quiet: true })

const baseSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().max(65_535).default(5000),
  MONGODB_URI: z.string().trim().default(''),
  CLIENT_URL: z.string().trim().min(1).default('http://localhost:5173'),
  JWT_SECRET: z.string().trim().default(''),
  JWT_EXPIRES_IN: z.string().trim().min(1).default('7d'),
  CLOUDINARY_CLOUD_NAME: z.string().trim().default(''),
  CLOUDINARY_API_KEY: z.string().trim().default(''),
  CLOUDINARY_API_SECRET: z.string().trim().default(''),
})

const productionSchema = baseSchema.extend({
  MONGODB_URI: z.string().trim().min(1, 'MONGODB_URI is required in production'),
  JWT_SECRET: z
    .string()
    .trim()
    .min(32, 'JWT_SECRET must be at least 32 characters in production'),
  CLOUDINARY_CLOUD_NAME: z.string().trim().min(1, 'CLOUDINARY_CLOUD_NAME is required in production'),
  CLOUDINARY_API_KEY: z.string().trim().min(1, 'CLOUDINARY_API_KEY is required in production'),
  CLOUDINARY_API_SECRET: z.string().trim().min(1, 'CLOUDINARY_API_SECRET is required in production'),
})

const schema = process.env.NODE_ENV === 'production' ? productionSchema : baseSchema

export const env = schema.parse(process.env)
export type Env = z.infer<typeof baseSchema>
