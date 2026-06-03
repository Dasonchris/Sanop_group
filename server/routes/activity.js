import express from 'express';
import { authenticateAccessToken } from './auth.js';
import { getRecentActivities, getSummary } from '../data/activityLog.js';
import { RefreshTokenStore } from '../data/refreshTokens.js';

const router = express.Router();
  { label: 'Active Sessions', value: 128 },
  { label: 'New Leads', value: 37 },
  { label: 'Daily Orders', value: 18 },
  { label: 'Support Requests', value: 5 },
];

router.get('/activities', authenticateAccessToken, async (req, res) => {
  const [feed, summaryData, activeSessions] = await Promise.all([
    getRecentActivities(50),
    getSummary(),
    RefreshTokenStore.countTokens(),
  ]);

  const summary = [
    { label: 'Active Sessions', value: activeSessions },
    { label: 'Events Last 24h', value: summaryData.eventsLast24h },
    { label: 'Total Events', value: summaryData.totalEvents },
    { label: 'Logins Today', value: summaryData.recentLogins },
  ];

  return res.json({ summary, feed });
});

export default router;
