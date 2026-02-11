import { Image as ImageIcon, Upload } from "lucide-react";
import { Product } from "@/lib/types";

interface Props {
  formData: Partial<Product>;
  setFormData: (data: Partial<Product>) => void;
}

export default function ProductMedia({ formData, setFormData }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="admin-card p-8 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-500/10 rounded-xl">
            <ImageIcon className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Product Images</h2>
            <p className="text-sm text-muted-foreground">Upload product photos</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Main Image */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Main Product Image <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              name="image"
              value={formData.image || ""}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="https://example.com/image.jpg"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Enter image URL or upload to your CDN
            </p>
          </div>

          {/* Image Preview */}
          {formData.image && (
            <div className="border-2 border-dashed border-border rounded-xl p-6 bg-secondary/20">
              <p className="text-sm font-semibold text-foreground mb-3">Image Preview</p>
              <div className="flex items-center justify-center">
                <img
                  src={formData.image}
                  alt="Product preview"
                  className="max-h-64 rounded-lg object-contain shadow-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=Invalid+Image';
                  }}
                />
              </div>
            </div>
          )}

          {/* Upload Area */}
          <div className="border-2 border-dashed border-border rounded-xl p-8 bg-secondary/10 hover:bg-secondary/20 transition-colors cursor-pointer">
            <div className="text-center">
              <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">
                PNG, JPG, WEBP up to 5MB
              </p>
            </div>
          </div>

          {/* Image Guidelines */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-2">
              📸 Image Guidelines
            </h3>
            <ul className="text-xs text-blue-800 dark:text-blue-300 space-y-1">
              <li>• Use high-quality images (minimum 800x800px)</li>
              <li>• White or transparent background recommended</li>
              <li>• Show product from multiple angles</li>
              <li>• Optimize images for web (compress before upload)</li>
              <li>• Use consistent image dimensions across products</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
