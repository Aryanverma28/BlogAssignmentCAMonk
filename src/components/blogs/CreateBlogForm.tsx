import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi } from '@/api/blogs';
import type { CreateBlogInput } from '@/types/blog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CreateBlogFormProps {
  onSuccess?: () => void;
}

export function CreateBlogForm({ onSuccess }: CreateBlogFormProps) {
  const [formData, setFormData] = useState<CreateBlogInput>({
    title: '',
    category: [],
    description: '',
    date: new Date().toISOString(),
    coverImage: '',
    content: '',
  });

  const [categoryInput, setCategoryInput] = useState('');
  const queryClient = useQueryClient();

  const createBlogMutation = useMutation({
    mutationFn: blogApi.createBlog,
    onSuccess: () => {
      // Invalidate and refetch blogs
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      // Reset form
      setFormData({
        title: '',
        category: [],
        description: '',
        date: new Date().toISOString(),
        coverImage: '',
        content: '',
      });
      setCategoryInput('');
      onSuccess?.();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.content || formData.category.length === 0) {
      alert('Please fill in all required fields');
      return;
    }
    createBlogMutation.mutate(formData);
  };

  const handleAddCategory = () => {
    if (categoryInput.trim() && !formData.category.includes(categoryInput.trim().toUpperCase())) {
      setFormData({
        ...formData,
        category: [...formData.category, categoryInput.trim().toUpperCase()],
      });
      setCategoryInput('');
    }
  };

  const handleRemoveCategory = (categoryToRemove: string) => {
    setFormData({
      ...formData,
      category: formData.category.filter((cat) => cat !== categoryToRemove),
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Create New Blog</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Blog Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter blog title"
              required
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Categories *</Label>
            <div className="flex gap-2">
              <Input
                id="category"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                placeholder="Add a category (e.g., TECH)"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCategory();
                  }
                }}
              />
              <Button type="button" onClick={handleAddCategory} variant="secondary">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.category.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm flex items-center gap-2"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(cat)}
                    className="hover:text-destructive"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of the blog"
              rows={3}
              required
            />
          </div>

          {/* Cover Image URL */}
          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image URL</Label>
            <Input
              id="coverImage"
              type="url"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Blog Content *</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Write your blog content here..."
              rows={8}
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button 
              type="submit" 
              disabled={createBlogMutation.isPending}
              className="flex-1"
            >
              {createBlogMutation.isPending ? 'Creating...' : 'Create Blog'}
            </Button>
          </div>

          {/* Error Message */}
          {createBlogMutation.isError && (
            <p className="text-sm text-red-500">
              Failed to create blog. Please try again.
            </p>
          )}

          {/* Success Message */}
          {createBlogMutation.isSuccess && (
            <p className="text-sm text-green-500">
              Blog created successfully!
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
