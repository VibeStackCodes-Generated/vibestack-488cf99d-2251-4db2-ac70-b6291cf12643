import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import type { EngagementByType } from '@/lib/data';
import { formatNumber } from '@/lib/data';

const barColors = {
  likes: 'hsl(330, 80%, 60%)',
  comments: 'hsl(280, 70%, 55%)',
  shares: 'hsl(200, 80%, 55%)',
  saves: 'hsl(160, 60%, 50%)',
};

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

export function EngagementChart({ data }: { data: EngagementByType[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Card className="border-border/50 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Engagement by Post Type</CardTitle>
          <p className="text-sm text-muted-foreground">Breakdown of interactions across content formats</p>
        </CardHeader>
        <CardContent>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 18%)" vertical={false} />
                <XAxis
                  dataKey="type"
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
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(240, 6%, 14%)' }} />
                <Legend
                  wrapperStyle={{ paddingTop: 16 }}
                  formatter={(value: string) => (
                    <span className="text-xs text-muted-foreground capitalize">{value}</span>
                  )}
                />
                <Bar dataKey="likes" fill={barColors.likes} radius={[4, 4, 0, 0]} barSize={16} />
                <Bar dataKey="comments" fill={barColors.comments} radius={[4, 4, 0, 0]} barSize={16} />
                <Bar dataKey="shares" fill={barColors.shares} radius={[4, 4, 0, 0]} barSize={16} />
                <Bar dataKey="saves" fill={barColors.saves} radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
