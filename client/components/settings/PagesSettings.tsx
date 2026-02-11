import { FileText, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
}

export default function PagesSettings() {
  const [pages, setPages] = useState<Page[]>([
    {
      id: '1',
      title: 'About Us',
      slug: 'about',
      content: '<h1>About BartanBazar</h1><p>Welcome to BartanBazar...</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-02-10',
    },
    {
      id: '2',
      title: 'Privacy Policy',
      slug: 'privacy',
      content: '<h1>Privacy Policy</h1><p>Your privacy is important to us...</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-01-20',
    },
    {
      id: '3',
      title: 'Terms & Conditions',
      slug: 'terms',
      content: '<h1>Terms & Conditions</h1><p>By using our website...</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-01-20',
    },
    {
      id: '4',
      title: 'Shipping Policy',
      slug: 'shipping',
      content: '<h1>Shipping Policy</h1><p>We offer fast and reliable shipping...</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-01-25',
    },
    {
      id: '5',
      title: 'Return & Refund Policy',
      slug: 'returns',
      content: '<h1>Return & Refund Policy</h1><p>We accept returns within 30 days...</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-01-25',
    },
  ]);

  const [showEditor, setShowEditor] = useState(false);
  const [editingPage, setEditingPage] = useState<Page | null>(null);

  const handleEdit = (page: Page) => {
    setEditingPage(page);
    setShowEditor(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this page?')) {
      setPages(pages.filter(p => p.id !== id));
    }
  };

  const handleSavePage = () => {
    if (editingPage) {
      if (editingPage.id === 'new') {
        setPages([...pages, { ...editingPage, id: Date.now().toString(), createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] }]);
      } else {
        setPages(pages.map(p => p.id === editingPage.id ? { ...editingPage, updatedAt: new Date().toISOString().split('T')[0] } : p));
      }
    }
    setShowEditor(false);
    setEditingPage(null);
  };

  const handleNewPage = () => {
    setEditingPage({
      id: 'new',
      title: '',
      slug: '',
      content: '',
      status: 'draft',
      createdAt: '',
      updatedAt: '',
    });
    setShowEditor(true);
  };

  if (showEditor && editingPage) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="admin-card p-8 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {editingPage.id === 'new' ? 'Create New Page' : 'Edit Page'}
              </h2>
              <p className="text-sm text-muted-foreground">Build your custom page content</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setShowEditor(false); setEditingPage(null); }}
                className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePage}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Save Page
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Page Title */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Page Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={editingPage.title}
                onChange={(e) => {
                  const title = e.target.value;
                  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
                  setEditingPage({ ...editingPage, title, slug });
                }}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Enter page title"
              />
            </div>

            {/* URL Slug */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                URL Slug <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={editingPage.slug}
                onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="page-url-slug"
              />
              <p className="text-xs text-muted-foreground mt-1">
                URL: https://bartanbazar.netlify.app/{editingPage.slug || 'page-slug'}
              </p>
            </div>

            {/* Page Content */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Page Content <span className="text-red-500">*</span>
              </label>
              <textarea
                value={editingPage.content}
                onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                rows={15}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors resize-none font-mono text-sm"
                placeholder="Enter HTML content or use the visual editor..."
              />
              <p className="text-xs text-muted-foreground mt-1">
                You can use HTML tags for formatting
              </p>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Status
              </label>
              <select
                value={editingPage.status}
                onChange={(e) => setEditingPage({ ...editingPage, status: e.target.value as 'published' | 'draft' })}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            {/* Preview */}
            <div className="border-2 border-border rounded-lg p-6 bg-secondary/10">
              <h3 className="text-sm font-semibold text-foreground mb-4">Preview</h3>
              <div 
                className="prose prose-sm max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: editingPage.content }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Pages List */}
      <div className="admin-card p-8 border-l-4 border-l-blue-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Custom Pages</h2>
              <p className="text-sm text-muted-foreground">Manage your website pages</p>
            </div>
          </div>
          <button
            onClick={handleNewPage}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Page
          </button>
        </div>

        <div className="space-y-3">
          {pages.map((page) => (
            <div
              key={page.id}
              className="flex items-center justify-between p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-foreground">{page.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    page.status === 'published'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30'
                  }`}>
                    {page.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  /{page.slug} • Updated: {page.updatedAt}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`https://bartanbazar.netlify.app/${page.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 transition-colors"
                  title="View Page"
                >
                  <Eye className="h-4 w-4" />
                </a>
                <button
                  onClick={() => handleEdit(page)}
                  className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 dark:bg-green-900/30 transition-colors"
                  title="Edit Page"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(page.id)}
                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 transition-colors"
                  title="Delete Page"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Page Builder Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-3">
          📄 Page Builder Features
        </h3>
        <ul className="text-xs text-blue-800 dark:text-blue-300 space-y-2">
          <li>• Create unlimited custom pages (About, Privacy, Terms, etc.)</li>
          <li>• Use HTML for full control over page design</li>
          <li>• SEO-friendly URLs with custom slugs</li>
          <li>• Draft and publish workflow</li>
          <li>• Live preview before publishing</li>
          <li>• Pages automatically appear in footer links</li>
        </ul>
      </div>
    </div>
  );
}
