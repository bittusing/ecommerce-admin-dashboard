import { AdminLayout } from "@/components/AdminLayout";
import { FolderTree, Plus, Edit, Trash2, Eye, EyeOff, Save } from "lucide-react";
import { useState } from "react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  parentId: string | null;
  isActive: boolean;
  order: number;
  productCount: number;
  children?: Category[];
}

export default function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Cookware',
      slug: 'cookware',
      description: 'Essential pots and pans for your kitchen',
      image: 'https://images.unsplash.com/photo-1593618022519-434d19c8061f?w=500',
      parentId: null,
      isActive: true,
      order: 1,
      productCount: 8,
      children: [
        {
          id: '1-1',
          name: 'Non-Stick Cookware',
          slug: 'non-stick-cookware',
          description: 'Non-stick pots and pans',
          image: '',
          parentId: '1',
          isActive: true,
          order: 1,
          productCount: 3,
        },
        {
          id: '1-2',
          name: 'Stainless Steel',
          slug: 'stainless-steel',
          description: 'Durable stainless steel cookware',
          image: '',
          parentId: '1',
          isActive: true,
          order: 2,
          productCount: 5,
        },
      ],
    },
    {
      id: '2',
      name: 'Bakeware',
      slug: 'bakeware',
      description: 'Everything you need for baking',
      image: 'https://images.unsplash.com/photo-1577003833154-a92bbd4d5d4f?w=500',
      parentId: null,
      isActive: true,
      order: 2,
      productCount: 5,
    },
    {
      id: '3',
      name: 'Utensils',
      slug: 'utensils',
      description: 'Quality tools for cooking',
      image: 'https://images.unsplash.com/photo-1591448811193-8b9d5a0e7c0a?w=500',
      parentId: null,
      isActive: true,
      order: 3,
      productCount: 6,
    },
    {
      id: '4',
      name: 'Storage',
      slug: 'storage',
      description: 'Keep your kitchen organized',
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500',
      parentId: null,
      isActive: true,
      order: 4,
      productCount: 4,
    },
  ]);

  const [showEditor, setShowEditor] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleNewCategory = () => {
    setEditingCategory({
      name: '',
      slug: '',
      description: '',
      image: '',
      parentId: null,
      isActive: true,
      order: categories.length + 1,
      productCount: 0,
    });
    setShowEditor(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setShowEditor(true);
  };

  const handleSave = () => {
    if (editingCategory && editingCategory.name) {
      if (editingCategory.id) {
        // Update existing
        setCategories(categories.map(c => 
          c.id === editingCategory.id ? { ...c, ...editingCategory } as Category : c
        ));
      } else {
        // Add new
        const newCat: Category = {
          ...editingCategory,
          id: Date.now().toString(),
        } as Category;
        setCategories([...categories, newCat]);
      }
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
      setShowEditor(false);
      setEditingCategory(null);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure? This will also delete all subcategories.')) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const handleToggleActive = (id: string) => {
    setCategories(categories.map(c => 
      c.id === id ? { ...c, isActive: !c.isActive } : c
    ));
  };

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  };

  const parentCategories = categories.filter(c => !c.parentId);

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-6 lg:px-8 sticky top-0 z-10">
          <div className="mx-auto max-w-full">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  Category Management
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage product categories and subcategories
                </p>
              </div>
              <button
                onClick={handleNewCategory}
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <Plus className="h-4 w-4" />
                New Category
              </button>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium text-center">✓ Category saved successfully!</p>
          </div>
        )}

        {/* Content */}
        <div className="mx-auto max-w-full px-6 py-8 lg:px-8">
          {showEditor ? (
            // Category Editor
            <div className="max-w-4xl mx-auto">
              <div className="admin-card p-8 border-l-4 border-l-blue-500">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">
                      {editingCategory?.id ? 'Edit Category' : 'New Category'}
                    </h2>
                    <p className="text-sm text-muted-foreground">Configure category details</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setShowEditor(false); setEditingCategory(null); }}
                      className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <Save className="h-4 w-4" />
                      Save Category
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Category Name */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Category Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editingCategory?.name || ''}
                      onChange={(e) => {
                        const name = e.target.value;
                        const slug = generateSlug(name);
                        setEditingCategory({ ...editingCategory, name, slug });
                      }}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="e.g., Cookware"
                    />
                  </div>

                  {/* URL Slug */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      URL Slug <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editingCategory?.slug || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, slug: e.target.value })}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="cookware"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      URL: /products?category={editingCategory?.slug || 'category-slug'}
                    </p>
                  </div>

                  {/* Parent Category */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Parent Category (Optional)
                    </label>
                    <select
                      value={editingCategory?.parentId || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, parentId: e.target.value || null })}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                    >
                      <option value="">None (Main Category)</option>
                      {parentCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                    <p className="text-xs text-muted-foreground mt-1">
                      Select a parent to create a subcategory
                    </p>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Description
                    </label>
                    <textarea
                      value={editingCategory?.description || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                      rows={3}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors resize-none"
                      placeholder="Brief description of this category"
                    />
                  </div>

                  {/* Category Image */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Category Image
                    </label>
                    <input
                      type="url"
                      value={editingCategory?.image || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, image: e.target.value })}
                      className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="https://example.com/image.jpg"
                    />
                    {editingCategory?.image && (
                      <div className="mt-4 p-4 border-2 border-dashed border-border rounded-lg">
                        <img src={editingCategory.image} alt="Preview" className="h-32 object-cover rounded" />
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-3">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingCategory?.isActive || false}
                        onChange={(e) => setEditingCategory({ ...editingCategory, isActive: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                    </label>
                    <span className="text-sm font-medium text-foreground">
                      Active (visible on website)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Categories List
            <div className="max-w-6xl mx-auto">
              <div className="admin-card p-8 border-l-4 border-l-blue-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-500/10 rounded-xl">
                    <FolderTree className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">All Categories</h2>
                    <p className="text-sm text-muted-foreground">
                      {categories.length} categories • {categories.reduce((sum, c) => sum + c.productCount, 0)} total products
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category.id}>
                      <div className="flex items-center gap-4 p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors">
                        {category.image && (
                          <img src={category.image} alt={category.name} className="h-16 w-16 rounded-lg object-cover" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold text-foreground text-lg">{category.name}</h3>
                            {category.isActive ? (
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30">
                                Active
                              </span>
                            ) : (
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-900/30">
                                Inactive
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{category.description}</p>
                          <p className="text-xs text-muted-foreground">
                            /{category.slug} • {category.productCount} products
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleActive(category.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              category.isActive
                                ? 'bg-green-100 text-green-600 hover:bg-green-200 dark:bg-green-900/30'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-900/30'
                            }`}
                            title={category.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {category.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                          </button>
                          <button
                            onClick={() => handleEdit(category)}
                            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 transition-colors"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(category.id)}
                            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Subcategories */}
                      {category.children && category.children.length > 0 && (
                        <div className="ml-12 mt-2 space-y-2">
                          {category.children.map((subcat) => (
                            <div key={subcat.id} className="flex items-center gap-4 p-3 border-2 border-border rounded-lg bg-secondary/10">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-foreground">{subcat.name}</h4>
                                <p className="text-xs text-muted-foreground">
                                  /{subcat.slug} • {subcat.productCount} products
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleEdit(subcat)}
                                  className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 transition-colors"
                                >
                                  <Edit className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={() => handleDelete(subcat.id)}
                                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 transition-colors"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Info Card */}
              <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-3">
                  📁 Category Management Features
                </h3>
                <ul className="text-xs text-blue-800 dark:text-blue-300 space-y-2">
                  <li>• Create unlimited categories and subcategories</li>
                  <li>• Categories automatically appear in website menu</li>
                  <li>• Products can be assigned to categories</li>
                  <li>• SEO-friendly category URLs</li>
                  <li>• Active/Inactive status control</li>
                  <li>• Category images for better presentation</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
