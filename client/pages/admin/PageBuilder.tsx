import { AdminLayout } from "@/components/AdminLayout";
import { FileText, Plus, Edit, Trash2, Eye, Save } from "lucide-react";
import { useState } from "react";

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
}

export default function PageBuilder() {
  const [pages, setPages] = useState<Page[]>([
    {
      id: '1',
      title: 'About Us',
      slug: 'about',
      content: '<h1>About BartanBazar</h1><p>Welcome to BartanBazar, your trusted source for quality kitchenware!</p><h2>Our Mission</h2><p>To provide the best kitchen products at affordable prices.</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-02-10',
    },
    {
      id: '2',
      title: 'Privacy Policy',
      slug: 'privacy',
      content: '<h1>Privacy Policy</h1><p>Your privacy is important to us. This policy explains how we collect and use your data.</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-01-20',
    },
    {
      id: '3',
      title: 'Terms & Conditions',
      slug: 'terms',
      content: '<h1>Terms & Conditions</h1><p>By using our website, you agree to these terms and conditions.</p>',
      status: 'published',
      createdAt: '2026-01-15',
      updatedAt: '2026-01-20',
    },
  ]);

  const [showEditor, setShowEditor] = useState(false);
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleNewPage = () => {
    setEditingPage({
      id: '',
      title: '',
      slug: '',
      content: '',
      status: 'draft',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    });
    setShowEditor(true);
  };

  const handleEdit = (page: Page) => {
    setEditingPage(page);
    setShowEditor(true);
  };

  const handleSave = () => {
    if (editingPage && editingPage.title && editingPage.slug) {
      if (editingPage.id) {
        setPages(pages.map(p => p.id === editingPage.id ? { ...editingPage, updatedAt: new Date().toISOString().split('T')[0] } : p));
      } else {
        setPages([...pages, { ...editingPage, id: Date.now().toString() }]);
      }
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
      setShowEditor(false);
      setEditingPage(null);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this page?')) {
      setPages(pages.filter(p => p.id !== id));
    }
  };

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-6 lg:px-8 sticky top-0 z-10">
          <div className="mx-auto max-w-full">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  Page Builder
                </h1>
                <p className="text-sm text-muted-foreground">
                  Create and manage custom pages
                </p>
              </div>
              {!showEditor && (
                <button
                  onClick={handleNewPage}
                  className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  New Page
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium text-center">✓ Page saved successfully!</p>
          </div>
        )}

        {/* Content */}
        <div className="mx-auto max-w-full px-6 py-8 lg:px-8">
          {showEditor && editingPage ? (
            // Page Editor
            <div className="max-w-5xl mx-auto">
              <div className="admin-card p-8 border-l-4 border-l-purple-500">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">
                      {editingPage.id ? 'Edit Page' : 'Create New Page'}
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
                      onClick={handleSave}
                      className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <Save className="h-4 w-4" />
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
                        const slug = generateSlug(title);
                        setEditingPage({ ...editingPage, title, slug });
                      }}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors"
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
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors"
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
                      rows={20}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors resize-none font-mono text-sm"
                      placeholder="Enter HTML content..."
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
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors"
                    >
                      <option value="draft">Draft (Not visible)</option>
                      <option value="published">Published (Live)</option>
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
          ) : (
            // Pages List
            <div className="max-w-5xl mx-auto">
              <div className="admin-card p-8 border-l-4 border-l-purple-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-500/10 rounded-xl">
                    <FileText className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">All Pages</h2>
                    <p className="text-sm text-muted-foreground">{pages.length} custom pages</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {pages.map((page) => (
                    <div
                      key={page.id}
                      className="flex items-center justify-between p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-foreground text-lg">{page.title}</h3>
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

              {/* Info Card */}
              <div className="mt-6 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-purple-900 dark:text-purple-200 mb-3">
                  📄 Page Builder Features
                </h3>
                <ul className="text-xs text-purple-800 dark:text-purple-300 space-y-2">
                  <li>• Create unlimited custom pages (About, Privacy, Terms, FAQ, etc.)</li>
                  <li>• Use HTML for full control over page design</li>
                  <li>• SEO-friendly URLs with custom slugs</li>
                  <li>• Draft and publish workflow</li>
                  <li>• Live preview before publishing</li>
                  <li>• Pages automatically appear in footer menu</li>
                  <li>• Edit and delete pages anytime</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
