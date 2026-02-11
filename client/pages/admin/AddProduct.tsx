import { AdminLayout } from "@/components/AdminLayout";
import { ArrowLeft, Package, DollarSign, Image as ImageIcon, Search, Star, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { sampleProducts } from "@/lib/sampleData";
import { Product } from "@/lib/types";
import ProductBasicInfo from "@/components/product/ProductBasicInfo";
import ProductPricing from "@/components/product/ProductPricing";
import ProductMedia from "@/components/product/ProductMedia";
import ProductSEO from "@/components/product/ProductSEO";
import ProductReviews from "@/components/product/ProductReviews";

export default function AddProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const existingProduct = isEditMode
    ? sampleProducts.find((p) => p.id === id)
    : null;

  const [activeTab, setActiveTab] = useState<'basic' | 'pricing' | 'media' | 'seo' | 'reviews'>('basic');
  const [formData, setFormData] = useState<Partial<Product>>(
    existingProduct || {
      name: "",
      sku: "",
      slug: "",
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

  const [saveSuccess, setSaveSuccess] = useState(false);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      navigate("/admin/products");
    }, 1500);
  };

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: Package },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'media', label: 'Media', icon: ImageIcon },
    { id: 'seo', label: 'SEO', icon: Search },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-6 lg:px-8 sticky top-0 z-10">
          <div className="mx-auto max-w-full">
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  {isEditMode ? "Edit Product" : "Add New Product"}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {isEditMode ? "Update product information" : "Create a new product listing"}
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/admin/products"
                  className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
                >
                  Cancel
                </Link>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  {isEditMode ? "Update Product" : "Create Product"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium text-center">✓ Product saved successfully!</p>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-border bg-card/50 sticky top-[120px] z-10">
          <div className="mx-auto max-w-full px-6 lg:px-8">
            <div className="flex gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-full px-6 py-8 lg:px-8">
          {activeTab === 'basic' && (
            <ProductBasicInfo formData={formData} setFormData={setFormData} generateSlug={generateSlug} />
          )}
          {activeTab === 'pricing' && (
            <ProductPricing formData={formData} setFormData={setFormData} />
          )}
          {activeTab === 'media' && (
            <ProductMedia formData={formData} setFormData={setFormData} />
          )}
          {activeTab === 'seo' && (
            <ProductSEO formData={formData} setFormData={setFormData} />
          )}
          {activeTab === 'reviews' && (
            <ProductReviews formData={formData} setFormData={setFormData} />
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
