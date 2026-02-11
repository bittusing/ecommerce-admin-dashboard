import { Menu as MenuIcon, Plus, Edit, Trash2, GripVertical, ChevronRight } from "lucide-react";
import { useState } from "react";

interface MenuItem {
  id: string;
  label: string;
  url: string;
  type: 'custom' | 'category' | 'page' | 'product';
  children?: MenuItem[];
  order: number;
}

export default function MenuSettings() {
  const [headerMenu, setHeaderMenu] = useState<MenuItem[]>([
    {
      id: '1',
      label: 'Home',
      url: '/',
      type: 'custom',
      order: 1,
    },
    {
      id: '2',
      label: 'Shop',
      url: '/products',
      type: 'custom',
      order: 2,
      children: [
        { id: '2-1', label: 'Cookware', url: '/products?category=cookware', type: 'category', order: 1 },
        { id: '2-2', label: 'Bakeware', url: '/products?category=bakeware', type: 'category', order: 2 },
        { id: '2-3', label: 'Utensils', url: '/products?category=utensils', type: 'category', order: 3 },
        { id: '2-4', label: 'Storage', url: '/products?category=storage', type: 'category', order: 4 },
      ],
    },
    {
      id: '3',
      label: 'Deals',
      url: '/deals',
      type: 'custom',
      order: 3,
    },
    {
      id: '4',
      label: 'About',
      url: '/about',
      type: 'page',
      order: 4,
    },
    {
      id: '5',
      label: 'Contact',
      url: '/contact',
      type: 'page',
      order: 5,
    },
  ]);

  const [footerMenu, setFooterMenu] = useState<MenuItem[]>([
    { id: 'f1', label: 'About Us', url: '/about', type: 'page', order: 1 },
    { id: 'f2', label: 'Privacy Policy', url: '/privacy', type: 'page', order: 2 },
    { id: 'f3', label: 'Terms & Conditions', url: '/terms', type: 'page', order: 3 },
    { id: 'f4', label: 'Shipping Policy', url: '/shipping', type: 'page', order: 4 },
    { id: 'f5', label: 'Return Policy', url: '/returns', type: 'page', order: 5 },
  ]);

  const [showAddMenu, setShowAddMenu] = useState(false);
  const [menuLocation, setMenuLocation] = useState<'header' | 'footer'>('header');
  const [newMenuItem, setNewMenuItem] = useState<Partial<MenuItem>>({
    label: '',
    url: '',
    type: 'custom',
  });

  const categories = [
    { id: 'cookware', name: 'Cookware', url: '/products?category=cookware' },
    { id: 'bakeware', name: 'Bakeware', url: '/products?category=bakeware' },
    { id: 'utensils', name: 'Utensils', url: '/products?category=utensils' },
    { id: 'storage', name: 'Storage', url: '/products?category=storage' },
  ];

  const pages = [
    { id: 'about', name: 'About Us', url: '/about' },
    { id: 'privacy', name: 'Privacy Policy', url: '/privacy' },
    { id: 'terms', name: 'Terms & Conditions', url: '/terms' },
    { id: 'shipping', name: 'Shipping Policy', url: '/shipping' },
    { id: 'returns', name: 'Return Policy', url: '/returns' },
    { id: 'contact', name: 'Contact', url: '/contact' },
  ];

  const handleAddMenuItem = () => {
    if (newMenuItem.label && newMenuItem.url) {
      const item: MenuItem = {
        id: Date.now().toString(),
        label: newMenuItem.label!,
        url: newMenuItem.url!,
        type: newMenuItem.type || 'custom',
        order: menuLocation === 'header' ? headerMenu.length + 1 : footerMenu.length + 1,
      };

      if (menuLocation === 'header') {
        setHeaderMenu([...headerMenu, item]);
      } else {
        setFooterMenu([...footerMenu, item]);
      }

      setNewMenuItem({ label: '', url: '', type: 'custom' });
      setShowAddMenu(false);
    }
  };

  const handleDeleteMenuItem = (id: string, location: 'header' | 'footer') => {
    if (location === 'header') {
      setHeaderMenu(headerMenu.filter(item => item.id !== id));
    } else {
      setFooterMenu(footerMenu.filter(item => item.id !== id));
    }
  };

  const handleQuickAdd = (type: 'category' | 'page', item: any, location: 'header' | 'footer') => {
    const menuItem: MenuItem = {
      id: Date.now().toString(),
      label: item.name,
      url: item.url,
      type: type,
      order: location === 'header' ? headerMenu.length + 1 : footerMenu.length + 1,
    };

    if (location === 'header') {
      setHeaderMenu([...headerMenu, menuItem]);
    } else {
      setFooterMenu([...footerMenu, menuItem]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Menu */}
      <div className="admin-card p-8 border-l-4 border-l-blue-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <MenuIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Header Menu</h2>
              <p className="text-sm text-muted-foreground">Main navigation menu</p>
            </div>
          </div>
          <button
            onClick={() => { setMenuLocation('header'); setShowAddMenu(true); }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Menu Item
          </button>
        </div>

        <div className="space-y-2">
          {headerMenu.map((item) => (
            <div key={item.id}>
              <div className="flex items-center gap-3 p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors">
                <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{item.label}</h3>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.url}</p>
                </div>
                <button
                  onClick={() => handleDeleteMenuItem(item.id, 'header')}
                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {/* Submenu Items */}
              {item.children && item.children.length > 0 && (
                <div className="ml-12 mt-2 space-y-2">
                  {item.children.map((child) => (
                    <div key={child.id} className="flex items-center gap-3 p-3 border-2 border-border rounded-lg bg-secondary/10">
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-foreground">{child.label}</h4>
                        <p className="text-xs text-muted-foreground">{child.url}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Menu */}
      <div className="admin-card p-8 border-l-4 border-l-green-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-500/10 rounded-xl">
              <MenuIcon className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Footer Menu</h2>
              <p className="text-sm text-muted-foreground">Footer navigation links</p>
            </div>
          </div>
          <button
            onClick={() => { setMenuLocation('footer'); setShowAddMenu(true); }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Menu Item
          </button>
        </div>

        <div className="space-y-2">
          {footerMenu.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors">
              <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{item.label}</h3>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30">
                    {item.type}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{item.url}</p>
              </div>
              <button
                onClick={() => handleDeleteMenuItem(item.id, 'footer')}
                className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Add Categories */}
      <div className="admin-card p-8 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-500/10 rounded-xl">
            <Plus className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Quick Add</h2>
            <p className="text-sm text-muted-foreground">Add categories and pages to menu</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Product Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleQuickAdd('category', cat, 'header')}
                  className="p-3 border-2 border-border rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors text-left"
                >
                  <p className="text-sm font-medium text-foreground">{cat.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">Add to Header</p>
                </button>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Pages</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => handleQuickAdd('page', page, 'footer')}
                  className="p-3 border-2 border-border rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors text-left"
                >
                  <p className="text-sm font-medium text-foreground">{page.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">Add to Footer</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Menu Modal */}
      {showAddMenu && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Add Menu Item to {menuLocation === 'header' ? 'Header' : 'Footer'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Menu Label
                </label>
                <input
                  type="text"
                  value={newMenuItem.label || ''}
                  onChange={(e) => setNewMenuItem({ ...newMenuItem, label: e.target.value })}
                  className="w-full rounded-lg border-2 border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                  placeholder="e.g., Shop Now"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  URL
                </label>
                <input
                  type="text"
                  value={newMenuItem.url || ''}
                  onChange={(e) => setNewMenuItem({ ...newMenuItem, url: e.target.value })}
                  className="w-full rounded-lg border-2 border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                  placeholder="/products"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Type
                </label>
                <select
                  value={newMenuItem.type || 'custom'}
                  onChange={(e) => setNewMenuItem({ ...newMenuItem, type: e.target.value as any })}
                  className="w-full rounded-lg border-2 border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="custom">Custom Link</option>
                  <option value="category">Category</option>
                  <option value="page">Page</option>
                  <option value="product">Product</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddMenu(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMenuItem}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Add Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-3">
          🎯 Menu Management Tips
        </h3>
        <ul className="text-xs text-blue-800 dark:text-blue-300 space-y-2">
          <li>• Drag items to reorder menu (coming soon)</li>
          <li>• Categories automatically link to filtered product pages</li>
          <li>• Pages link to custom pages you create</li>
          <li>• Header menu supports dropdown submenus</li>
          <li>• Footer menu is best for legal/info pages</li>
          <li>• Keep header menu to 5-7 items for best UX</li>
        </ul>
      </div>
    </div>
  );
}
