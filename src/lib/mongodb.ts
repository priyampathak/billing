import { MongoClient, Db } from 'mongodb'
import mongoose from 'mongoose'

const MONGODB_URI = 'mongodb+srv://hexerve:qwertasdfg90@cluster0.8uqerf8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const MONGODB_DB = 'quotation_system'

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local')
}

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const client = new MongoClient(MONGODB_URI)
  await client.connect()
  const db = client.db(MONGODB_DB)

  cachedClient = client
  cachedDb = db

  return { client, db }
}

// Mongoose connection for schema-based operations
let isConnected = false

export async function connectToMongoose() {
  if (isConnected) {
    return
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB,
    })
    isConnected = true
    console.log('Connected to MongoDB with Mongoose')
  } catch (error) {
    console.error('Error connecting to MongoDB:', error)
    throw error
  }
}