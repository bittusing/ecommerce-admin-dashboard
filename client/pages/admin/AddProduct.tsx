import { AdminLayout } from "@/components/AdminLayout";
import { ArrowLeft, Plus, X } from "lucide-react";
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { sampleProducts } from "@/lib/sampleData";
import { Product } from "@/lib/types";

export default function AddProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const existingProduct = isEditMode
    ? sampleProducts.find((p) => p.id === id)
    : null;

  const [formData, setFormData] = useState<Partial<Product>>(
    existingProduct || {
      name: "",
      sku: "",
      description: "",
      shortDescription: "",
      category: "Electronics",
      price: 0,
      originalPrice: 0,
      discount: 0,
      image: "",
      images: [],
      stock: 0,
      rating: 0,
      reviewCount: 0,
      reviews: [],
      seoTitle: "",
      seoDescription: "",
      seoKeywords: [],
      metaTags: {
        title: "",
        description: "",
        keywords: [],
      },
      status: "Active",
    }
  );

  const [newKeyword, setNewKeyword] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...((prev[parent as keyof typeof prev] as any) || {}),
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: name === "price" || name === "stock" || name === "rating" || name === "discount" ? 
          parseFloat(value) : name === "reviewCount" ? parseInt(value) : value,
      }));
    }
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      setFormData((prev) => ({
        ...prev,
        seoKeywords: [...(prev.seoKeywords || []), newKeyword],
        metaTags: {
          ...prev.metaTags!,
          keywords: [...(prev.metaTags?.keywords || []), newKeyword],
        },
      }));
      setNewKeyword("");
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    setFormData((prev) => ({
      ...prev,
      seoKeywords: prev.seoKeywords?.filter((k) => k !== keyword),
      metaTags: {
        ...prev.metaTags!,
        keywords: prev.metaTags?.keywords.filter((k) => k !== keyword),
      },
    }));
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      navigate("/admin/products");
    }, 1500);
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isEditMode ? "Edit Product" : "Add New Product"}
            </h1>
            <p className="text-muted-foreground">
              Fill in all product details, pricing, inventory, and SEO information
            </p>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium">Product saved successfully!</p>
          </div>
        )}

        {/* Main Content */}
        <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8 lg:py-12">
          <form className="space-y-8">
            {/* Basic Information */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Basic Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Enter product name"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      SKU *
                    </label>
                    <input
                      type="text"
                      name="sku"
                      value={formData.sku || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="e.g., PROD-001"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category || "Electronics"}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      required
                    >
                      <option value="Electronics">Electronics</option>
                      <option value="Wearables">Wearables</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Short Description *
                  </label>
                  <input
                    type="text"
                    name="shortDescription"
                    value={formData.shortDescription || ""}
                    onChange={handleChange}
                    maxLength={150}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Brief product description (max 150 chars)"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description || ""}
                    onChange={handleChange}
                    rows={5}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    placeholder="Enter detailed product description"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Pricing & Inventory */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Pricing & Inventory
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sale Price *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price || 0}
                    onChange={handleChange}
                    step="0.01"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="0.00"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Original Price
                  </label>
                  <input
                    type="number"
                    name="originalPrice"
                    value={formData.originalPrice || 0}
                    onChange={handleChange}
                    step="0.01"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Discount (%)
                  </label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount || 0}
                    onChange={handleChange}
                    step="0.01"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock || 0}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="0"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Reviews & Ratings */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Reviews & Ratings
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Average Rating (0-5)
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating || 0}
                    onChange={handleChange}
                    min="0"
                    max="5"
                    step="0.1"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Review Count
                  </label>
                  <input
                    type="number"
                    name="reviewCount"
                    value={formData.reviewCount || 0}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Media */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Product Images
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Main Image URL *
                  </label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                  {formData.image && (
                    <img
                      src={formData.image}
                      alt="preview"
                      className="mt-4 h-32 w-32 rounded-lg object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* SEO Settings */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                SEO Settings
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    SEO Title *
                  </label>
                  <input
                    type="text"
                    name="seoTitle"
                    value={formData.seoTitle || ""}
                    onChange={handleChange}
                    maxLength={60}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="SEO optimized title (50-60 chars)"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {formData.seoTitle?.length || 0}/60 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Meta Description *
                  </label>
                  <textarea
                    name="seoDescription"
                    value={formData.seoDescription || ""}
                    onChange={handleChange}
                    maxLength={160}
                    rows={3}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    placeholder="Meta description (150-160 chars)"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {formData.seoDescription?.length || 0}/160 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    SEO Keywords
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddKeyword();
                        }
                      }}
                      className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="Add keyword and press Enter"
                    />
                    <button
                      type="button"
                      onClick={handleAddKeyword}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      <Plus className="h-4 w-4" />
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.seoKeywords?.map((keyword) => (
                      <button
                        key={keyword}
                        type="button"
                        onClick={() => handleRemoveKeyword(keyword)}
                        className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary/20"
                      >
                        {keyword}
                        <X className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Status
              </h2>
              <select
                name="status"
                value={formData.status || "Active"}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                {isEditMode ? "Update Product" : "Add Product"}
              </button>
              <Link
                to="/admin/products"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
