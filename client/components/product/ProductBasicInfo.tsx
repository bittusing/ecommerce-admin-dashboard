import { Package } from "lucide-react";
import { Product } from "@/lib/types";

interface Props {
  formData: Partial<Product>;
  setFormData: (data: Partial<Product>) => void;
  generateSlug: (name: string) => string;
}

export default function ProductBasicInfo({ formData, setFormData, generateSlug }: Props) {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const newData = {
      ...formData,
      [name]: value,
    };
    
    if (name === "name" && !formData.slug) {
      newData.slug = generateSlug(value);
    }
    
    setFormData(newData);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="admin-card p-8 border-l-4 border-l-primary">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Package className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Product Information</h2>
            <p className="text-sm text-muted-foreground">Basic details about your product</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
              placeholder="Enter product name"
              required
            />
          </div>

          {/* SKU and Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                SKU <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="sku"
                value={formData.sku || ""}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                placeholder="e.g., PROD-001"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category || "Electronics"}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                required
              >
                <option value="cookware">Cookware</option>
                <option value="bakeware">Bakeware</option>
                <option value="utensils">Utensils</option>
                <option value="storage">Storage</option>
                <option value="Electronics">Electronics</option>
                <option value="Wearables">Wearables</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>
          </div>

          {/* URL Slug */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              URL Slug <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="slug"
              value={formData.slug || ""}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
              placeholder="product-url-slug"
              required
            />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <span className="font-medium">Preview:</span>
              <span className="text-primary">https://bartanbazar.netlify.app/product/{formData.slug || "product-url-slug"}</span>
            </p>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Short Description <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="shortDescription"
              value={formData.shortDescription || ""}
              onChange={handleChange}
              maxLength={150}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
              placeholder="Brief product description (max 150 characters)"
              required
            />
            <p className="text-xs text-muted-foreground mt-1 text-right">
              {formData.shortDescription?.length || 0}/150 characters
            </p>
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Full Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows={6}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
              placeholder="Enter detailed product description"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Product Status
            </label>
            <select
              name="status"
              value={formData.status || "Active"}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
