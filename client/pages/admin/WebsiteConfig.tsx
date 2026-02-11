import { AdminLayout } from "@/components/AdminLayout";
import { Save, Eye } from "lucide-react";
import { useState } from "react";
import { sampleProducts, homepageConfig as defaultConfig } from "@/lib/sampleData";

export default function WebsiteConfig() {
  const [config, setConfig] = useState(defaultConfig);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({ ...config, title: e.target.value });
  };

  const handleSubtitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({ ...config, subtitle: e.target.value });
  };

  const handleHeroImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({ ...config, heroImage: e.target.value });
  };

  const handleToggleSection = (section: string) => {
    setConfig({ ...config, [section]: !config[section] });
  };

  const handleProductSelect = (
    section: "featured" | "recommended",
    productId: string
  ) => {
    const key = section === "featured" ? "featuredProductIds" : "recommendedProductIds";
    const current = config[key];

    if (current.includes(productId)) {
      setConfig({
        ...config,
        [key]: current.filter((id: string) => id !== productId),
      });
    } else {
      setConfig({
        ...config,
        [key]: [...current, productId],
      });
    }
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const featuredProducts = sampleProducts.filter((p) =>
    config.featuredProductIds.includes(p.id)
  );
  const recommendedProducts = sampleProducts.filter((p) =>
    config.recommendedProductIds.includes(p.id)
  );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Website Configuration
            </h1>
            <p className="text-muted-foreground">
              Manage your website homepage layout, content, and featured products
            </p>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium">Website configuration saved successfully!</p>
          </div>
        )}

        {/* Main Content */}
        <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8 lg:py-12">
          <div className="space-y-8">
            {/* Hero Section Configuration */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Hero Section
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Page Title *
                  </label>
                  <input
                    type="text"
                    value={config.title}
                    onChange={handleTitleChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Welcome to E-Store"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={config.subtitle}
                    onChange={handleSubtitleChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Discover premium products"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Hero Image URL
                  </label>
                  <input
                    type="url"
                    value={config.heroImage}
                    onChange={handleHeroImageChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="https://example.com/hero.jpg"
                  />
                  {config.heroImage && (
                    <img
                      src={config.heroImage}
                      alt="Hero"
                      className="mt-4 h-32 w-full rounded-lg object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Sections Display Configuration */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Display Sections
              </h2>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer p-4 border border-border rounded-lg hover:bg-secondary/30 transition">
                  <input
                    type="checkbox"
                    checked={config.showFeaturedSection}
                    onChange={() => handleToggleSection("showFeaturedSection")}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Featured Products Section
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Show hand-picked featured products on homepage
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-4 border border-border rounded-lg hover:bg-secondary/30 transition">
                  <input
                    type="checkbox"
                    checked={config.showRecommendedSection}
                    onChange={() => handleToggleSection("showRecommendedSection")}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Recommended Products Section
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Display recommended products based on trends
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-4 border border-border rounded-lg hover:bg-secondary/30 transition">
                  <input
                    type="checkbox"
                    checked={config.showLatestSection}
                    onChange={() => handleToggleSection("showLatestSection")}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Latest Products Section
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Show the most recently added products
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-4 border border-border rounded-lg hover:bg-secondary/30 transition">
                  <input
                    type="checkbox"
                    checked={config.showBestSellersSection}
                    onChange={() => handleToggleSection("showBestSellersSection")}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Best Sellers Section
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Display your best selling products
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Featured Products Selection */}
            {config.showFeaturedSection && (
              <div className="admin-card p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Featured Products ({config.featuredProductIds.length} selected)
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Select which products to feature on the homepage
                </p>
                <div className="space-y-2">
                  {sampleProducts.map((product) => (
                    <label
                      key={product.id}
                      className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg hover:bg-secondary/30 transition"
                    >
                      <input
                        type="checkbox"
                        checked={config.featuredProductIds.includes(product.id)}
                        onChange={() => handleProductSelect("featured", product.id)}
                        className="w-4 h-4 rounded"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-10 w-10 rounded object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Products Selection */}
            {config.showRecommendedSection && (
              <div className="admin-card p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Recommended Products ({config.recommendedProductIds.length} selected)
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Select products to recommend to customers
                </p>
                <div className="space-y-2">
                  {sampleProducts.map((product) => (
                    <label
                      key={product.id}
                      className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg hover:bg-secondary/30 transition"
                    >
                      <input
                        type="checkbox"
                        checked={config.recommendedProductIds.includes(product.id)}
                        onChange={() => handleProductSelect("recommended", product.id)}
                        className="w-4 h-4 rounded"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-10 w-10 rounded object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Preview */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Preview
              </h2>
              <div className="bg-secondary/20 rounded-lg p-6 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">
                  {config.title}
                </h3>
                <p className="text-muted-foreground">{config.subtitle}</p>
                {config.showFeaturedSection && (
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">
                      Featured: {featuredProducts.length} products
                    </p>
                  </div>
                )}
                {config.showRecommendedSection && (
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">
                      Recommended: {recommendedProducts.length} products
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Save className="h-4 w-4" />
                Save Configuration
              </button>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                <Eye className="h-4 w-4" />
                Preview Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
