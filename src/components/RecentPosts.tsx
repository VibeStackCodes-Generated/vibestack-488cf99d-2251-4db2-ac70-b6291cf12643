import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import type { RecentPost } from '@/lib/data';
import { formatNumber } from '@/lib/data';

const platformColors: Record<string, string> = {
  instagram: 'bg-gradient-to-r from-pink-500 to-purple-500 text-white',
  twitter: 'bg-sky-500 text-white',
  tiktok: 'bg-zinc-800 text-white border border-zinc-600',
  linkedin: 'bg-blue-600 text-white',
};

const platformLabels: Record<string, string> = {
  instagram: 'Instagram',
  twitter: 'Twitter/X',
  tiktok: 'TikTok',
  linkedin: 'LinkedIn',
};

export function RecentPosts({ posts }: { posts: RecentPost[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Recent Posts</CardTitle>
          <p className="text-sm text-muted-foreground">Latest content performance across platforms</p>
        </CardHeader>
        <CardContent>
          {posts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-sm">No posts found in the selected date range.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="group flex items-start gap-4 p-4 rounded-xl bg-secondary/40 hover:bg-secondary/70 transition-all duration-200 border border-transparent hover:border-primary/20"
                >
                  <img
                    src={`https://img.vibestack.site/s/${encodeURIComponent(post.image)}/80/80`}
                    alt={post.image}
                    loading="lazy"
                    className="w-14 h-14 rounded-lg object-cover flex-shrink-0 ring-1 ring-border"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge className={`text-[10px] px-2 py-0.5 font-medium ${platformColors[post.platform]}`}>
                        {platformLabels[post.platform]}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(post.date, 'MMM d, yyyy')}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90 line-clamp-2 mb-2 leading-relaxed">
                      {post.snippet}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Heart className="w-3.5 h-3.5 text-pink-400" />
                        <span className="font-medium">{formatNumber(post.likes)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MessageCircle className="w-3.5 h-3.5 text-purple-400" />
                        <span className="font-medium">{formatNumber(post.comments)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Share2 className="w-3.5 h-3.5 text-sky-400" />
                        <span className="font-medium">{formatNumber(post.shares)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
