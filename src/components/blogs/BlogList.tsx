import { useQuery } from '@tanstack/react-query';
import { blogApi } from '@/api/blogs';
import { BlogListItem } from './BlogListItem';
import { Skeleton } from '@/components/ui/skeleton';

interface BlogListProps {
  onBlogSelect: (blogId: string) => void;
  selectedBlogId?: string;
}

export function BlogList({ onBlogSelect, selectedBlogId }: BlogListProps) {
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: blogApi.getAllBlogs,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-32 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center">
        <p className="text-red-500">Error loading blogs</p>
        <p className="text-sm text-muted-foreground mt-2">
          Make sure the JSON server is running on port 3001
        </p>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        No blogs found
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <BlogListItem
          key={blog.id}
          blog={blog}
          isSelected={selectedBlogId === blog.id}
          onClick={() => onBlogSelect(blog.id)}
        />
      ))}
    </div>
  );
}
