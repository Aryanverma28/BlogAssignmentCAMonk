import { useQuery } from '@tanstack/react-query';
import { blogApi } from '@/api/blogs';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface BlogDetailProps {
  blogId: string;
}

export function BlogDetail({ blogId }: BlogDetailProps) {
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ['blog', blogId],
    queryFn: () => blogApi.getBlogById(blogId),
    enabled: !!blogId,
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500">Error loading blog details</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        Select a blog to view details
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cover Image */}
      <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden bg-gray-800">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <div className="absolute top-4 left-4 right-4">
          <p className="text-orange-400 text-sm">Blog Cover Image</p>
        </div>
      </div>

      {/* Blog Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-green-400">
        {blog.title}
      </h1>

      {/* Category and Date */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-blue-400">Category</span>
          <span className="text-muted-foreground">|</span>
        </div>
        <div className="flex gap-2">
          {blog.category.map((cat, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="text-blue-400 border-blue-400/30"
            >
              {cat}
            </Badge>
          ))}
        </div>
        <span className="text-muted-foreground ml-auto">Date</span>
        <span className="text-blue-400">{formatDate(blog.date)}</span>
      </div>

      {/* Description */}
      <div>
        <h2 className="text-xl font-semibold text-green-400 mb-2">Blog Description</h2>
        <p className="text-gray-300 leading-relaxed">{blog.description}</p>
      </div>

      {/* Content */}
      <div>
        <h2 className="text-xl font-semibold text-green-400 mb-2">Blog Content</h2>
        <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
          {blog.content}
        </div>
      </div>

      {/* Tags */}
      <div>
        <h3 className="text-lg font-semibold text-blue-400 mb-2">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {blog.category.map((tag, index) => (
            <Badge 
              key={index} 
              variant="secondary"
              className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
