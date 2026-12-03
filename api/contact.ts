import dns from 'node:dns';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { MongoClient } from 'mongodb';

interface ReqLike extends IncomingMessage {
  body?: unknown;
}

interface ResLike extends ServerResponse {
  status?: (code: number) => ResLike;
  json?: (payload: unknown) => void;
}

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (!globalForMongo._mongoClientPromise) {
    const connectWithFallback = async () => {
      try {
        const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
        return await client.connect();
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('querySrv') || msg.includes('ECONNREFUSED')) {
          dns.setServers(['8.8.8.8', '1.1.1.1']);
          const retryClient = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
          return await retryClient.connect();
        }
        throw err;
      }
    };

    globalForMongo._mongoClientPromise = connectWithFallback().catch((err) => {
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }

  return globalForMongo._mongoClientPromise;
}

function sendJson(res: ResLike, statusCode: number, payload: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: ReqLike): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<
      string,
      unknown
    >;
  } catch {
    return {};
  }
}

export default async function handler(req: ReqLike, res: ResLike) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'GET') {
    try {
      const client = await getMongoClient();
      const db = client.db();
      const collection = db.collection('portfolio_inquiries');
      const totalInquiries = await collection.countDocuments();
      sendJson(res, 200, {
        ok: true,
        database: db.databaseName,
        collection: 'portfolio_inquiries',
        totalInquiries,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Database connection failed';
      sendJson(res, 500, { ok: false, error: message });
    }
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const topic = String(body.topic ?? 'General Inquiry').trim();
    const message = String(body.message ?? '').trim();

    if (!name || name.length < 2) {
      sendJson(res, 400, { ok: false, error: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!message || message.length < 5) {
      sendJson(res, 400, { ok: false, error: 'Please enter a brief message (at least 5 characters).' });
      return;
    }

    const client = await getMongoClient();
    const db = client.db();
    const collection = db.collection('portfolio_inquiries');

    const doc = {
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      topic: topic.slice(0, 120),
      message: message.slice(0, 3000),
      source: 'ayush-portfolio',
      createdAt: new Date(),
    };

    const result = await collection.insertOne(doc);

    sendJson(res, 201, {
      ok: true,
      id: result.insertedId.toString(),
      message: 'Message stored in MongoDB! Ayush will get back to you soon.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to store inquiry';
    sendJson(res, 500, { ok: false, error: message });
  }
}
