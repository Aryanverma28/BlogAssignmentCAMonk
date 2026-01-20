import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { BlogList } from './components/blogs/BlogList';
import { BlogDetail } from './components/blogs/BlogDetail';
import { CreateBlogForm } from './components/blogs/CreateBlogForm';
import { Button } from './components/ui/button';
import './App.css';

function BlogPage() {
  const [selectedBlogId, setSelectedBlogId] = useState<string>();
  const navigate = useNavigate();

  const handleBlogSelect = (blogId: string) => {
    setSelectedBlogId(blogId);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-400">CA Monk Blog</h1>
          <Button 
            onClick={() => navigate('/create')}
            variant="default"
            className="bg-blue-600 hover:bg-blue-700"
          >
            Create New Blog
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Blog List */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 custom-scrollbar">
              <BlogList 
                onBlogSelect={handleBlogSelect}
                selectedBlogId={selectedBlogId}
              />
            </div>
          </aside>

          {/* Main Content Area - Blog Detail */}
          <main className="lg:col-span-8 xl:col-span-9">
            <div className="bg-gray-900/30 rounded-lg border border-gray-800 p-6">
              {selectedBlogId ? (
                <BlogDetail blogId={selectedBlogId} />
              ) : (
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                  <p className="text-lg">Select a blog from the list to view details</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function CreateBlogPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-400">CA Monk Blog</h1>
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
          >
            Back to Blogs
          </Button>
        </div>
      </header>

      {/* Form Content */}
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <CreateBlogForm 
          onSuccess={() => {
            setTimeout(() => navigate('/'), 1500);
          }}
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogPage />} />
      <Route path="/create" element={<CreateBlogPage />} />
    </Routes>
  );
}

export default App;
