import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Activity, Bell, Search, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import type { DateRange } from 'react-day-picker';

import { KPICard } from '@/components/KPICard';
import { FollowersChart } from '@/components/FollowersChart';
import { EngagementChart } from '@/components/EngagementChart';
import { RecentPosts } from '@/components/RecentPosts';
import { DateRangePicker } from '@/components/DateRangePicker';
import {
  kpiData,
  followerGrowthData,
  engagementByTypeData,
  recentPosts,
  filterFollowerData,
  filterRecentPosts,
} from '@/lib/data';

export default function Index() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

  const filteredFollowerData = useMemo(
    () => filterFollowerData(followerGrowthData, { from: dateRange?.from, to: dateRange?.to }),
    [dateRange]
  );

  const filteredPosts = useMemo(
    () => filterRecentPosts(recentPosts, { from: dateRange?.from, to: dateRange?.to }),
    [dateRange]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">Pulse</h1>
                <p className="text-[10px] text-muted-foreground -mt-0.5 tracking-widest uppercase">Analytics</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search posts, metrics..."
                  className="w-64 pl-9 h-9 bg-secondary/50 border-border/50 text-sm focus:border-primary/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative h-9 w-9 text-muted-foreground hover:text-foreground">
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
                <Settings className="w-4.5 h-4.5" />
              </Button>
              <Separator orientation="vertical" className="h-6 mx-1" />
              <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                <AvatarImage src="https://img.vibestack.site/s/woman%20headshot%20studio%20lighting/200/200" alt="Sarah Chen" />
                <AvatarFallback className="bg-primary/20 text-primary text-xs font-semibold">SC</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Page Title & Date Picker */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Track your social media performance across all platforms
            </p>
          </div>
          <DateRangePicker dateRange={dateRange} onDateRangeChange={setDateRange} />
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpiData.map((kpi, index) => (
            <KPICard key={kpi.label} data={kpi} index={index} />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <FollowersChart data={filteredFollowerData.length > 0 ? filteredFollowerData : followerGrowthData} />
          <EngagementChart data={engagementByTypeData} />
        </div>

        {/* Recent Posts */}
        <RecentPosts posts={filteredPosts.length > 0 || dateRange?.from ? filteredPosts : recentPosts} />

        {/* Footer */}
        <footer className="mt-12 pb-8 text-center">
          <p className="text-xs text-muted-foreground">
            Pulse Analytics &copy; 2026 &middot; Data refreshed every 15 minutes
          </p>
        </footer>
      </main>
    </div>
  );
}
