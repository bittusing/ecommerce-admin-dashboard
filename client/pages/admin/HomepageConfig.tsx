import { AdminLayout } from "@/components/AdminLayout";
import { useState } from "react";
import { 
  Plus, 
  X, 
  Image as ImageIcon, 
  Eye, 
  EyeOff, 
  GripVertical,
  Save,
  LayoutGrid,
  Tag,
  Star,
  TrendingUp
} from "lucide-react";

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  buttonText: string;
  isActive: boolean;
  order: number;
}

interface Section {
  id: string;
  type: 'featured-products' | 'categories' | 'deals' | 'new-arrivals' | 'top-rated' | 'custom-banner';
  title: string;
  isVisible: boolean;
  order: number;
  config?: any;
}

export default function HomepageConfig() {
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // Hero Banners
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: '1',
      title: 'Summer Sale',
      subtitle: 'Up to 50% off on selected items',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200',
      link: '/deals',
      buttonText: 'Shop Now',
      isActive: true,
      order: 1,
    },
    {
      id: '2',
      title: 'New Arrivals',
      subtitle: 'Check out our latest products',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200',
      link: '/products',
      buttonText: 'Explore',
      isActive: true,
      order: 2,
    },
  ]);

  // Homepage Sections
  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      type: 'featured-products',
      title: 'Featured Products',
      isVisible: true,
      order: 1,
      config: { limit: 8 }
    },
    {
      id: '2',
      type: 'categories',
      title: 'Shop by Category',
      isVisible: true,
      order: 2,
      config: { layout: 'grid' }
    },
    {
      id: '3',
      type: 'deals',
      title: 'Hot Deals',
      isVisible: true,
      order: 3,
      config: { limit: 6 }
    },
    {
      id: '4',
      type: 'new-arrivals',
      title: 'New Arrivals',
      isVisible: true,
      order: 4,
      config: { limit: 8 }
    },
    {
      id: '5',
      type: 'top-rated',
      title: 'Top Rated Products',
      isVisible: true,
      order: 5,
      config: { limit: 6 }
    },
  ]);

  const [newBanner, setNewBanner] = useState<Partial<Banner>>({
    title: '',
    subtitle: '',
    image: '',
    link: '',
    buttonText: 'Shop Now',
    isActive: true,
  });

  const [showAddBanner, setShowAddBanner] = useState(false);

  const handleAddBanner = () => {
    if (newBanner.title && newBanner.image) {
      const banner: Banner = {
        id: Date.now().toString(),
        title: newBanner.title!,
        subtitle: newBanner.subtitle || '',
        image: newBanner.image!,
        link: newBanner.link || '/products',
        buttonText: newBanner.buttonText || 'Shop Now',
        isActive: true,
        order: banners.length + 1,
      };
      setBanners([...banners, banner]);
      setNewBanner({
        title: '',
        subtitle: '',
        image: '',
        link: '',
        buttonText: 'Shop Now',
        isActive: true,
      });
      setShowAddBanner(false);
    }
  };

  const handleRemoveBanner = (id: string) => {
    setBanners(banners.filter(b => b.id !== id));
  };

  const handleToggleBanner = (id: string) => {
    setBanners(banners.map(b => 
      b.id === id ? { ...b, isActive: !b.isActive } : b
    ));
  };

  const handleToggleSection = (id: string) => {
    setSections(sections.map(s => 
      s.id === id ? { ...s, isVisible: !s.isVisible } : s
    ));
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const getSectionIcon = (type: string) => {
    switch (type) {
      case 'featured-products': return <Star className="h-5 w-5" />;
      case 'categories': return <LayoutGrid className="h-5 w-5" />;
      case 'deals': return <Tag className="h-5 w-5" />;
      case 'new-arrivals': return <TrendingUp className="h-5 w-5" />;
      case 'top-rated': return <Star className="h-5 w-5" />;
      default: return <LayoutGrid className="h-5 w-5" />;
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-full">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Homepage Configuration
            </h1>
            <p className="text-muted-foreground">
              Manage hero banners, sections, and homepage layout
            </p>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium">Homepage configuration saved successfully!</p>
          </div>
        )}

        {/* Main Content */}
        <div className="mx-auto max-w-full px-4 py-8 lg:px-8 lg:py-12 space-y-8">
          
          {/* Hero Banners Section */}
          <div className="admin-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-1">
                  Hero Banners
                </h2>
                <p className="text-sm text-muted-foreground">
                  Manage main carousel banners on homepage
                </p>
              </div>
              <button
                onClick={() => setShowAddBanner(!showAddBanner)}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
                Add Banner
              </button>
            </div>

            {/* Add Banner Form */}
            {showAddBanner && (
              <div className="mb-6 p-4 border border-border rounded-lg bg-secondary/20">
                <h3 className="font-medium text-foreground mb-4">New Banner</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Banner Title"
                    value={newBanner.title || ''}
                    onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground"
                  />
                  <input
                    type="text"
                    placeholder="Subtitle"
                    value={newBanner.subtitle || ''}
                    onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground"
                  />
                  <input
                    type="url"
                    placeholder="Image URL"
                    value={newBanner.image || ''}
                    onChange={(e) => setNewBanner({ ...newBanner, image: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Link URL (e.g., /deals)"
                      value={newBanner.link || ''}
                      onChange={(e) => setNewBanner({ ...newBanner, link: e.target.value })}
                      className="rounded-lg border border-border bg-background px-4 py-2 text-foreground"
                    />
                    <input
                      type="text"
                      placeholder="Button Text"
                      value={newBanner.buttonText || ''}
                      onChange={(e) => setNewBanner({ ...newBanner, buttonText: e.target.value })}
                      className="rounded-lg border border-border bg-background px-4 py-2 text-foreground"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddBanner}
                      className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      Add Banner
                    </button>
                    <button
                      onClick={() => setShowAddBanner(false)}
                      className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Banners List */}
            <div className="space-y-3">
              {banners.map((banner) => (
                <div
                  key={banner.id}
                  className="flex items-center gap-4 p-4 border border-border rounded-lg bg-background"
                >
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                  
                  {banner.image && (
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="h-16 w-24 rounded object-cover"
                    />
                  )}
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{banner.title}</h4>
                    <p className="text-sm text-muted-foreground">{banner.subtitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Link: {banner.link} • Button: {banner.buttonText}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleBanner(banner.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        banner.isActive
                          ? 'bg-green-100 text-green-600 dark:bg-green-900/30'
                          : 'bg-gray-100 text-gray-400 dark:bg-gray-800'
                      }`}
                      title={banner.isActive ? 'Active' : 'Inactive'}
                    >
                      {banner.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => handleRemoveBanner(banner.id)}
                      className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Homepage Sections */}
          <div className="admin-card p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Homepage Sections
              </h2>
              <p className="text-sm text-muted-foreground">
                Control which sections appear on the homepage and their order
              </p>
            </div>

            <div className="space-y-3">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className="flex items-center gap-4 p-4 border border-border rounded-lg bg-background"
                >
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                  
                  <div className="flex items-center gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {getSectionIcon(section.type)}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{section.title}</h4>
                      <p className="text-xs text-muted-foreground capitalize">
                        {section.type.replace('-', ' ')}
                        {section.config?.limit && ` • Shows ${section.config.limit} items`}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleSection(section.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      section.isVisible
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                        : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                    }`}
                  >
                    {section.isVisible ? 'Visible' : 'Hidden'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <Save className="h-4 w-4" />
              Save Configuration
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
