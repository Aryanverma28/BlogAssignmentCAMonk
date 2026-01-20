import type { Blog } from '@/types/blog';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BlogListItemProps {
  blog: Blog;
  isSelected: boolean;
  onClick: () => void;
}

export function BlogListItem({ blog, isSelected, onClick }: BlogListItemProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-lg ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <Badge variant="secondary" className="text-orange-500 bg-orange-500/10 border-0">
            {blog.category[0]}
          </Badge>
          <span className="text-xs text-muted-foreground">{formatDate(blog.date)}</span>
        </div>
        <h3 className="text-lg font-semibold text-blue-400 mb-2">{blog.title}</h3>
        <p className="text-sm text-orange-400 line-clamp-2">{blog.description}</p>
      </CardContent>
    </Card>
  );
}
