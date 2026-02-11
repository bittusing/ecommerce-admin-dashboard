import { DollarSign, TrendingDown, Package as PackageIcon } from "lucide-react";
import { Product } from "@/lib/types";

interface Props {
  formData: Partial<Product>;
  setFormData: (data: Partial<Product>) => void;
}

export default function ProductPricing({ formData, setFormData }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: parseFloat(value) || 0,
    });
  };

  const calculateDiscount = () => {
    if (formData.originalPrice && formData.price) {
      const discount = ((formData.originalPrice - formData.price) / formData.originalPrice) * 100;
      return discount.toFixed(1);
    }
    return "0";
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Pricing */}
      <div className="admin-card p-8 border-l-4 border-l-green-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-green-500/10 rounded-xl">
            <DollarSign className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Pricing</h2>
            <p className="text-sm text-muted-foreground">Set product prices and discounts</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Sale Price (₹) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
              <input
                type="number"
                name="price"
                value={formData.price || 0}
                onChange={handleChange}
                step="0.01"
                className="w-full rounded-lg border-2 border-border bg-background pl-8 pr-4 py-3 text-foreground focus:border-green-500 focus:outline-none transition-colors"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Original Price (₹)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice || 0}
                onChange={handleChange}
                step="0.01"
                className="w-full rounded-lg border-2 border-border bg-background pl-8 pr-4 py-3 text-foreground focus:border-green-500 focus:outline-none transition-colors"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Discount (%)
            </label>
            <div className="relative">
              <TrendingDown className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="number"
                name="discount"
                value={formData.discount || calculateDiscount()}
                onChange={handleChange}
                step="0.01"
                className="w-full rounded-lg border-2 border-border bg-background pl-10 pr-4 py-3 text-foreground focus:border-green-500 focus:outline-none transition-colors"
                placeholder="0"
              />
            </div>
            {formData.originalPrice && formData.price && (
              <p className="text-xs text-green-600 mt-1">
                Auto-calculated: {calculateDiscount()}% off
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Inventory */}
      <div className="admin-card p-8 border-l-4 border-l-blue-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500/10 rounded-xl">
            <PackageIcon className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Inventory</h2>
            <p className="text-sm text-muted-foreground">Manage stock quantity</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Stock Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock || 0}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="0"
              required
            />
            {formData.stock !== undefined && (
              <p className={`text-xs mt-1 ${formData.stock < 10 ? 'text-red-600' : 'text-green-600'}`}>
                {formData.stock < 10 ? '⚠️ Low stock alert' : '✓ Stock available'}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Stock Status
            </label>
            <div className="flex items-center gap-4 h-[52px]">
              <div className={`px-4 py-2 rounded-lg font-medium ${
                formData.stock && formData.stock > 0
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30'
              }`}>
                {formData.stock && formData.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
