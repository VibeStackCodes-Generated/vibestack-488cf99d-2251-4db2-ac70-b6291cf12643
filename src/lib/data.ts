import { subDays, subMonths, format, isWithinInterval, startOfDay, endOfDay } from 'date-fns';

const today = new Date();

export interface KPIData {
  label: string;
  value: string;
  trend: number;
  trendLabel: string;
  sparkline: number[];
  icon: string;
}

export const kpiData: KPIData[] = [
  {
    label: 'Total Followers',
    value: '12.4K',
    trend: 12.5,
    trendLabel: 'vs last month',
    sparkline: [8200, 8900, 9400, 10100, 10800, 11200, 11600, 12000, 12100, 12250, 12350, 12400],
    icon: 'users',
  },
  {
    label: 'Engagement Rate',
    value: '4.2%',
    trend: 0.8,
    trendLabel: 'vs last month',
    sparkline: [3.1, 3.4, 3.2, 3.6, 3.8, 3.5, 3.9, 4.0, 3.8, 4.1, 4.0, 4.2],
    icon: 'heart',
  },
  {
    label: 'Posts This Month',
    value: '23',
    trend: -4.2,
    trendLabel: 'vs last month',
    sparkline: [18, 22, 25, 20, 28, 24, 19, 26, 21, 23, 22, 23],
    icon: 'edit',
  },
  {
    label: 'Total Reach',
    value: '89K',
    trend: 18.3,
    trendLabel: 'vs last month',
    sparkline: [42000, 48000, 52000, 58000, 61000, 65000, 70000, 74000, 78000, 82000, 85000, 89000],
    icon: 'eye',
  },
];

export interface FollowerGrowthPoint {
  month: string;
  date: Date;
  followers: number;
  organic: number;
  paid: number;
}

export const followerGrowthData: FollowerGrowthPoint[] = [
  { month: 'Oct 2025', date: subMonths(today, 5), followers: 8200, organic: 6800, paid: 1400 },
  { month: 'Nov 2025', date: subMonths(today, 4), followers: 9400, organic: 7600, paid: 1800 },
  { month: 'Dec 2025', date: subMonths(today, 3), followers: 10100, organic: 8100, paid: 2000 },
  { month: 'Jan 2026', date: subMonths(today, 2), followers: 10800, organic: 8500, paid: 2300 },
  { month: 'Feb 2026', date: subMonths(today, 1), followers: 11600, organic: 9000, paid: 2600 },
  { month: 'Mar 2026', date: today, followers: 12400, organic: 9500, paid: 2900 },
];

export interface EngagementByType {
  type: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
}

export const engagementByTypeData: EngagementByType[] = [
  { type: 'Reels', likes: 4200, comments: 890, shares: 1200, saves: 650 },
  { type: 'Carousels', likes: 3100, comments: 720, shares: 580, saves: 890 },
  { type: 'Stories', likes: 2800, comments: 340, shares: 420, saves: 210 },
  { type: 'Static', likes: 1900, comments: 410, shares: 290, saves: 380 },
  { type: 'Videos', likes: 3600, comments: 650, shares: 980, saves: 520 },
];

export interface RecentPost {
  id: string;
  snippet: string;
  platform: 'instagram' | 'twitter' | 'tiktok' | 'linkedin';
  likes: number;
  comments: number;
  shares: number;
  date: Date;
  image: string;
}

export const recentPosts: RecentPost[] = [
  {
    id: '1',
    snippet: 'Behind the scenes of our latest product shoot — the team absolutely crushed it today! 🎬✨',
    platform: 'instagram',
    likes: 1243,
    comments: 89,
    shares: 156,
    date: subDays(today, 1),
    image: 'product photography studio setup',
  },
  {
    id: '2',
    snippet: 'Just dropped our Q1 growth report. 40% increase in organic reach — here\'s what we learned 📈',
    platform: 'linkedin',
    likes: 892,
    comments: 134,
    shares: 267,
    date: subDays(today, 2),
    image: 'business growth chart presentation',
  },
  {
    id: '3',
    snippet: 'POV: When the analytics dashboard finally shows green across the board 💚 #MarketingWins',
    platform: 'twitter',
    likes: 2156,
    comments: 203,
    shares: 445,
    date: subDays(today, 3),
    image: 'laptop screen analytics green',
  },
  {
    id: '4',
    snippet: 'New tutorial: How to create scroll-stopping content in under 60 seconds ⚡ Link in bio!',
    platform: 'tiktok',
    likes: 5621,
    comments: 412,
    shares: 1893,
    date: subDays(today, 5),
    image: 'content creator filming video',
  },
  {
    id: '5',
    snippet: 'Meet the team behind Pulse Analytics — we\'re hiring! Check out our open roles 🚀',
    platform: 'instagram',
    likes: 743,
    comments: 56,
    shares: 98,
    date: subDays(today, 7),
    image: 'diverse team office meeting',
  },
];

export function filterFollowerData(data: FollowerGrowthPoint[], dateRange: { from?: Date; to?: Date }) {
  if (!dateRange.from && !dateRange.to) return data;
  return data.filter((point) => {
    const from = dateRange.from ? startOfDay(dateRange.from) : new Date(0);
    const to = dateRange.to ? endOfDay(dateRange.to) : new Date();
    return isWithinInterval(point.date, { start: from, end: to });
  });
}

export function filterRecentPosts(posts: RecentPost[], dateRange: { from?: Date; to?: Date }) {
  if (!dateRange.from && !dateRange.to) return posts;
  return posts.filter((post) => {
    const from = dateRange.from ? startOfDay(dateRange.from) : new Date(0);
    const to = dateRange.to ? endOfDay(dateRange.to) : new Date();
    return isWithinInterval(post.date, { start: from, end: to });
  });
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}
