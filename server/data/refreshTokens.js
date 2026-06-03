import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import Redis from 'ioredis';

const STORAGE_FILE = path.resolve(new URL('refreshTokens.json', import.meta.url).pathname);
const refreshTokenStore = new Map();

const useRedis = Boolean(process.env.REDIS_URL);
let redisClient = null;
if (useRedis) {
  redisClient = new Redis(process.env.REDIS_URL);
}

// Load persisted tokens if available (fallback)
try {
  if (!useRedis && fs.existsSync(STORAGE_FILE)) {
    const raw = fs.readFileSync(STORAGE_FILE, 'utf8');
    const obj = JSON.parse(raw || '{}');
    for (const [userId, arr] of Object.entries(obj)) {
      refreshTokenStore.set(userId, new Set(arr));
    }
  }
} catch (e) {
  // ignore load errors
}

function persist() {
  if (useRedis) return; // Redis is authoritative
  const obj = {};
  for (const [userId, tokens] of refreshTokenStore.entries()) {
    obj[userId] = Array.from(tokens);
  }
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(obj, null, 2));
  } catch (e) {
    // ignore write errors for now
  }
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function redisAdd(userId, hashed, expiresSeconds = 90 * 24 * 60 * 60) {
  const key = `refresh:${userId}`;
  await redisClient.sadd(key, hashed);
  await redisClient.set(`refreshToken:${hashed}`, userId, 'EX', expiresSeconds);
}

async function redisHas(userId, hashed) {
  const key = `refresh:${userId}`;
  const v = await redisClient.sismember(key, hashed);
  return v === 1;
}

async function redisRemoveByHashed(hashed) {
  const mapKey = `refreshToken:${hashed}`;
  const userId = await redisClient.get(mapKey);
  if (!userId) return false;
  const key = `refresh:${userId}`;
  await redisClient.srem(key, hashed);
  await redisClient.del(mapKey);
  return true;
}

async function redisRotate(userId, oldHashed, newHashed, expiresSeconds = 90 * 24 * 60 * 60) {
  const key = `refresh:${userId}`;
  const exists = await redisClient.sismember(key, oldHashed);
  if (exists !== 1) return false;
  await redisClient.srem(key, oldHashed);
  await redisClient.sadd(key, newHashed);
  await redisClient.del(`refreshToken:${oldHashed}`);
  await redisClient.set(`refreshToken:${newHashed}`, userId, 'EX', expiresSeconds);
  return true;
}

export const RefreshTokenStore = {
  async addToken(userId, token) {
    const hashed = hashToken(token);
    if (useRedis) {
      await redisAdd(userId, hashed);
      return;
    }
    const existingSet = refreshTokenStore.get(userId) || new Set();
    existingSet.add(hashed);
    refreshTokenStore.set(userId, existingSet);
    persist();
  },
  async hasToken(userId, token) {
    const hashed = hashToken(token);
    if (useRedis) return redisHas(userId, hashed);
    return refreshTokenStore.get(userId)?.has(hashed) || false;
  },
  async removeTokenByToken(token) {
    const hashed = hashToken(token);
    if (useRedis) return redisRemoveByHashed(hashed);
    for (const [userId, tokens] of refreshTokenStore.entries()) {
      if (tokens.has(hashed)) {
        tokens.delete(hashed);
        if (tokens.size === 0) {
          refreshTokenStore.delete(userId);
        } else {
          refreshTokenStore.set(userId, tokens);
        }
        persist();
        return true;
      }
    }
    return false;
  },
  async rotateToken(userId, oldToken, newToken) {
    const oldHashed = hashToken(oldToken);
    const newHashed = hashToken(newToken);
    if (useRedis) return redisRotate(userId, oldHashed, newHashed);
    const tokens = refreshTokenStore.get(userId) || new Set();
    if (tokens.has(oldHashed)) {
      tokens.delete(oldHashed);
      tokens.add(newHashed);
      refreshTokenStore.set(userId, tokens);
      persist();
      return true;
    }
    return false;
  },
  async removeAllForUser(userId) {
    if (useRedis) {
      await redisClient.del(`refresh:${userId}`);
      return;
    }
    refreshTokenStore.delete(userId);
    persist();
  },
  async countTokens() {
    if (useRedis) {
      const keys = await redisClient.keys('refresh:*');
      let total = 0;
      for (const key of keys) {
        total += await redisClient.scard(key);
      }
      return total;
    }
    let count = 0;
    for (const tokens of refreshTokenStore.values()) {
      count += tokens.size;
    }
    return count;
  },
};
