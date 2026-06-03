import fs from 'fs';
import path from 'path';
import Redis from 'ioredis';

const STORAGE_FILE = path.resolve(new URL('activityLog.json', import.meta.url).pathname);
const MAX_ENTRIES = 200;
const activityFeed = [];

const useRedis = Boolean(process.env.REDIS_URL);
let redisClient = null;
if (useRedis) {
  redisClient = new Redis(process.env.REDIS_URL);
}

try {
  if (!useRedis && fs.existsSync(STORAGE_FILE)) {
    const raw = fs.readFileSync(STORAGE_FILE, 'utf8');
    const parsed = JSON.parse(raw || '[]');
    if (Array.isArray(parsed)) {
      activityFeed.push(...parsed.slice(-MAX_ENTRIES));
    }
  }
} catch (error) {
  // ignore load errors
}

function persistActivityFeed() {
  if (useRedis) return;
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(activityFeed, null, 2));
  } catch (error) {
    // ignore write errors for now
  }
}

function createActivityEntry({ userId, username, role, action, details }) {
  return {
    timestamp: new Date().toISOString(),
    userId,
    username,
    role,
    action,
    details,
  };
}

async function redisLogEntry(entry) {
  const payload = JSON.stringify(entry);
  await redisClient.lpush('activity:log', payload);
  await redisClient.ltrim('activity:log', 0, MAX_ENTRIES - 1);
}

async function redisGetRecentActivities(limit = 50) {
  const rawItems = await redisClient.lrange('activity:log', 0, Math.min(limit - 1, MAX_ENTRIES - 1));
  return rawItems.map((item) => JSON.parse(item));
}

export async function logActivity(userId, username, role, action, details) {
  const entry = createActivityEntry({ userId, username, role, action, details });
  if (useRedis) {
    await redisLogEntry(entry);
    return entry;
  }

  activityFeed.unshift(entry);
  if (activityFeed.length > MAX_ENTRIES) {
    activityFeed.splice(MAX_ENTRIES);
  }
  persistActivityFeed();
  return entry;
}

export async function getRecentActivities(limit = 50) {
  if (useRedis) {
    return redisGetRecentActivities(limit);
  }
  return activityFeed.slice(0, limit);
}

export async function getSummary() {
  const entries = await getRecentActivities(MAX_ENTRIES);
  const now = new Date();
  const cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const eventsLast24h = entries.filter((entry) => new Date(entry.timestamp) >= cutoff).length;
  const recentLogins = entries.filter((entry) => entry.action === 'login' && new Date(entry.timestamp) >= cutoff).length;
  const totalEvents = entries.length;

  return {
    eventsLast24h,
    recentLogins,
    totalEvents,
  };
}
