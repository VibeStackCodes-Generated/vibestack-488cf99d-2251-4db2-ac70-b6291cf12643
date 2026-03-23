import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import type { FollowerGrowthPoint } from '@/lib/data';
import { formatNumber } from '@/lib/data';

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover border border-border rounded-lg px-4 py-3 shadow-xl">
      <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
      {payload.map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground capitalize">{entry.dataKey}:</span>
          <span className="font-semibold text-foreground">{formatNumber(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

export function FollowersChart({ data }: { data: FollowerGrowthPoint[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="border-border/50 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Followers Growth</CardTitle>
          <p className="text-sm text-muted-foreground">Organic vs paid follower acquisition over time</p>
        </CardHeader>
        <CardContent>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradFollowers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(330, 80%, 60%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(330, 80%, 60%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradOrganic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(280, 70%, 55%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(280, 70%, 55%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradPaid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(200, 80%, 55%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(200, 80%, 55%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 18%)" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: 'hsl(240, 5%, 55%)', fontSize: 12 }}
                  axisLine={{ stroke: 'hsl(240, 6%, 18%)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: 'hsl(240, 5%, 55%)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => formatNumber(v)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: 16 }}
                  formatter={(value: string) => (
                    <span className="text-xs text-muted-foreground capitalize">{value}</span>
                  )}
                />
                <Area
                  type="monotone"
                  dataKey="followers"
                  stroke="hsl(330, 80%, 60%)"
                  strokeWidth={2.5}
                  fill="url(#gradFollowers)"
                  dot={{ fill: 'hsl(330, 80%, 60%)', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(330, 80%, 60%)', strokeWidth: 2, fill: 'hsl(240, 8%, 10%)' }}
                />
                <Area
                  type="monotone"
                  dataKey="organic"
                  stroke="hsl(280, 70%, 55%)"
                  strokeWidth={2}
                  fill="url(#gradOrganic)"
                  dot={{ fill: 'hsl(280, 70%, 55%)', strokeWidth: 0, r: 3 }}
                  activeDot={{ r: 5, stroke: 'hsl(280, 70%, 55%)', strokeWidth: 2, fill: 'hsl(240, 8%, 10%)' }}
                />
                <Area
                  type="monotone"
                  dataKey="paid"
                  stroke="hsl(200, 80%, 55%)"
                  strokeWidth={2}
                  fill="url(#gradPaid)"
                  dot={{ fill: 'hsl(200, 80%, 55%)', strokeWidth: 0, r: 3 }}
                  activeDot={{ r: 5, stroke: 'hsl(200, 80%, 55%)', strokeWidth: 2, fill: 'hsl(240, 8%, 10%)' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
