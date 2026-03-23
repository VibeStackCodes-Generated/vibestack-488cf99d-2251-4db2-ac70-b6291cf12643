import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Users, Heart, Edit3, Eye } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import type { KPIData } from '@/lib/data';

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  heart: Heart,
  edit: Edit3,
  eye: Eye,
};

export function KPICard({ data, index }: { data: KPIData; index: number }) {
  const Icon = iconMap[data.icon] || Users;
  const isPositive = data.trend >= 0;
  const sparklineData = data.sparkline.map((v, i) => ({ value: v, index: i }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="relative overflow-hidden border-border/50 bg-card p-5 hover:border-primary/30 transition-all duration-300 group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-4.5 h-4.5 text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{data.label}</span>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold tracking-tight text-foreground">{data.value}</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                {isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                )}
                <span className={`text-xs font-semibold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                  {isPositive ? '+' : ''}{data.trend}%
                </span>
                <span className="text-xs text-muted-foreground">{data.trendLabel}</span>
              </div>
            </div>
            <div className="w-24 h-12">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparklineData}>
                  <defs>
                    <linearGradient id={`sparkGrad-${index}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(330, 80%, 60%)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(330, 80%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(330, 80%, 60%)"
                    strokeWidth={2}
                    fill={`url(#sparkGrad-${index})`}
                    dot={false}
                    isAnimationActive={true}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
