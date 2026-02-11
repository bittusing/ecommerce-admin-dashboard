import { AdminLayout } from "@/components/AdminLayout";
import { Save, Globe, Zap, Bell } from "lucide-react";

export default function Settings() {
  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Settings
            </h1>
            <p className="text-muted-foreground">
              Configure your store and application preferences
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
          {/* Store Settings */}
          <div className="admin-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 dark:bg-blue-950 rounded-lg">
                <Globe className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                Store Settings
              </h2>
            </div>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Store Name
                </label>
                <input
                  type="text"
                  defaultValue="My E-Commerce Store"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Store URL
                </label>
                <input
                  type="text"
                  defaultValue="https://mystore.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Admin Email
                </label>
                <input
                  type="email"
                  defaultValue="admin@mystore.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Currency
                </label>
                <select className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                  <option>USD - United States Dollar</option>
                  <option>EUR - Euro</option>
                  <option>GBP - British Pound</option>
                  <option>INR - Indian Rupee</option>
                </select>
              </div>
            </form>
          </div>

          {/* SEO Settings */}
          <div className="admin-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 dark:bg-purple-950 rounded-lg">
                <Zap className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                SEO Settings
              </h2>
            </div>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Meta Title
                </label>
                <input
                  type="text"
                  defaultValue="My E-Commerce Store - Buy Quality Products"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Recommended: 50-60 characters
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Meta Description
                </label>
                <textarea
                  defaultValue="Shop the best products at great prices. Free shipping on orders over $50."
                  rows={3}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Recommended: 150-160 characters
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Meta Keywords
                </label>
                <input
                  type="text"
                  defaultValue="e-commerce, shop, products, quality, affordable"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </form>
          </div>

          {/* Notification Settings */}
          <div className="admin-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-100 dark:bg-orange-950 rounded-lg">
                <Bell className="h-5 w-5 text-orange-600" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                Notification Settings
              </h2>
            </div>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-border cursor-pointer"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Email on New Orders
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Receive email notifications when new orders are placed
                  </p>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-border cursor-pointer"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Email on Low Stock
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Get notified when product stock runs low
                  </p>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-border cursor-pointer"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Email on New Reviews
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Receive notifications for new customer reviews
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            <Save className="h-4 w-4" />
            Save Settings
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
